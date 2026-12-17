import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import os from 'node:os';
import assert from 'node:assert/strict';

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const strict = args.has('--strict');
const manifestArg = process.argv.find((arg) => arg.startsWith('--manifest='));
const reportArg = process.argv.find((arg) => arg.startsWith('--report='));
const manifestPath = manifestArg ? resolveManifestPath(manifestArg.slice('--manifest='.length)) : path.join(root, 'design-qa', 'visual-regression.json');
const reportPath = reportArg ? resolveManifestPath(reportArg.slice('--report='.length)) : path.join(root, 'design-qa', 'visual-regression-results.json');
const qaResultsPath = path.join(root, 'design-qa', 'qa-results.json');

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const resolveFromRoot = (file) => path.isAbsolute(file) ? file : path.join(root, file);
function resolveManifestPath(file) {
  return path.isAbsolute(file) ? file : path.join(root, file);
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

function decodePng(file) {
  const buffer = fs.readFileSync(file);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!buffer.subarray(0, 8).equals(signature)) throw new Error(`not a PNG: ${file}`);

  let width;
  let height;
  let bitDepth;
  let colorType;
  let interlace;
  const idat = [];
  let offset = 8;
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  if (!width || !height || bitDepth !== 8 || interlace !== 0) {
    throw new Error(`only 8-bit, non-interlaced PNGs are supported: ${file}`);
  }
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (!channels) throw new Error(`unsupported PNG color type ${colorType}: ${file}`);
  const rowBytes = width * channels;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const pixels = Buffer.alloc(width * height * 4);
  const previous = Buffer.alloc(rowBytes);
  let rawOffset = 0;
  for (let y = 0; y < height; y += 1) {
    const filter = raw[rawOffset++];
    const row = Buffer.alloc(rowBytes);
    for (let x = 0; x < rowBytes; x += 1) {
      const value = raw[rawOffset++];
      const left = x >= channels ? row[x - channels] : 0;
      const up = previous[x] || 0;
      const upperLeft = x >= channels ? previous[x - channels] || 0 : 0;
      row[x] = (value + (filter === 1 ? left : filter === 2 ? up : filter === 3 ? Math.floor((left + up) / 2) : filter === 4 ? paeth(left, up, upperLeft) : 0)) & 0xff;
    }
    for (let x = 0; x < width; x += 1) {
      const source = x * channels;
      const target = (y * width + x) * 4;
      if (colorType === 6) {
        pixels[target] = row[source];
        pixels[target + 1] = row[source + 1];
        pixels[target + 2] = row[source + 2];
        pixels[target + 3] = row[source + 3];
      } else if (colorType === 2) {
        pixels[target] = row[source];
        pixels[target + 1] = row[source + 1];
        pixels[target + 2] = row[source + 2];
        pixels[target + 3] = 255;
      } else if (colorType === 4) {
        pixels[target] = row[source];
        pixels[target + 1] = row[source];
        pixels[target + 2] = row[source];
        pixels[target + 3] = row[source + 1];
      } else {
        pixels[target] = row[source];
        pixels[target + 1] = row[source];
        pixels[target + 2] = row[source];
        pixels[target + 3] = 255;
      }
    }
    row.copy(previous);
  }
  return { width, height, pixels };
}

function encodeRgbaPng(width, height, pixels) {
  const scanlines = Buffer.alloc(height * (width * 4 + 1));
  for (let y = 0; y < height; y += 1) {
    scanlines[y * (width * 4 + 1)] = 0;
    pixels.copy(scanlines, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const chunk = (type, data) => {
    const typeBuffer = Buffer.from(type);
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const checksum = Buffer.alloc(4);
    checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
    return Buffer.concat([length, typeBuffer, data, checksum]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(scanlines, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function comparePng(referencePath, implementationPath, diffPath, options) {
  const reference = decodePng(referencePath);
  const implementation = decodePng(implementationPath);
  if (reference.width !== implementation.width || reference.height !== implementation.height) {
    return {
      status: 'failed',
      reason: 'dimension-mismatch',
      reference: { width: reference.width, height: reference.height },
      implementation: { width: implementation.width, height: implementation.height },
    };
  }
  const diff = Buffer.alloc(reference.pixels.length, 0);
  const tolerance = options.channelTolerance;
  let differingPixels = 0;
  let maxDelta = 0;
  let totalDelta = 0;
  for (let index = 0; index < reference.pixels.length; index += 4) {
    // PNG stores unassociated RGB: low-alpha pixels from different renderers
    // can have different RGB values while representing the same visible color.
    // Compare premultiplied color and alpha independently, retaining thresholds.
    const referenceAlpha = reference.pixels[index + 3] / 255;
    const implementationAlpha = implementation.pixels[index + 3] / 255;
    const delta = Math.max(
      Math.abs(reference.pixels[index] * referenceAlpha - implementation.pixels[index] * implementationAlpha),
      Math.abs(reference.pixels[index + 1] * referenceAlpha - implementation.pixels[index + 1] * implementationAlpha),
      Math.abs(reference.pixels[index + 2] * referenceAlpha - implementation.pixels[index + 2] * implementationAlpha),
      Math.abs(reference.pixels[index + 3] - implementation.pixels[index + 3]),
    );
    maxDelta = Math.max(maxDelta, delta);
    totalDelta += delta;
    if (delta > tolerance) {
      differingPixels += 1;
      const diffIndex = index;
      diff[diffIndex] = 255;
      diff[diffIndex + 1] = 55;
      diff[diffIndex + 2] = 47;
      diff[diffIndex + 3] = 255;
    } else {
      diff[index + 3] = 0;
    }
  }
  const pixelCount = reference.width * reference.height;
  const differingRatio = differingPixels / pixelCount;
  const result = {
    status: differingRatio <= options.allowedPixelRatio ? 'passed' : 'failed',
    dimensions: { width: reference.width, height: reference.height },
    differingPixels,
    differingRatio: Number(differingRatio.toFixed(6)),
    meanChannelDelta: Number((totalDelta / pixelCount).toFixed(4)),
    maxChannelDelta: maxDelta,
    threshold: options,
    colorComparison: 'premultiplied-rgba',
  };
  if (diffPath) {
    fs.mkdirSync(path.dirname(diffPath), { recursive: true });
    fs.writeFileSync(diffPath, encodeRgbaPng(reference.width, reference.height, diff));
    result.diffImage = path.relative(root, diffPath);
  }
  return result;
}

function main() {
  if (!fs.existsSync(manifestPath)) throw new Error(`missing manifest: ${path.relative(root, manifestPath)}`);
  const manifest = readJson(manifestPath);
  const options = {
    channelTolerance: manifest.threshold?.channelTolerance ?? 8,
    allowedPixelRatio: manifest.threshold?.allowedPixelRatio ?? 0.005,
  };
  const results = [];
  for (const pair of manifest.pairs ?? []) {
    const referencePath = resolveFromRoot(pair.reference);
    const implementationPath = resolveFromRoot(pair.implementation);
    if (!fs.existsSync(referencePath)) {
      results.push({ id: pair.id, status: 'failed', reason: 'missing-reference', reference: pair.reference });
      continue;
    }
    if (!fs.existsSync(implementationPath)) {
      results.push({ id: pair.id, status: 'pending', reason: 'missing-implementation-capture', implementation: pair.implementation });
      continue;
    }
    try {
      results.push({ id: pair.id, ...comparePng(referencePath, implementationPath, pair.diff, options) });
    } catch (error) {
      results.push({ id: pair.id, status: 'failed', reason: 'decode-error', message: error.message });
    }
  }
  const failed = results.filter((item) => item.status === 'failed');
  const pending = results.filter((item) => item.status === 'pending');
  const report = {
    status: failed.length ? 'failed' : pending.length ? 'pending' : 'verified',
    generatedAt: new Date().toISOString(),
    manifest: path.relative(root, manifestPath),
    viewport: manifest.viewport,
    threshold: options,
    counts: { total: results.length, passed: results.filter((item) => item.status === 'passed').length, failed: failed.length, pending: pending.length },
    results,
  };
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  if (!manifestArg && fs.existsSync(qaResultsPath)) {
    const qa = readJson(qaResultsPath);
    qa.visualRegression = {
      status: report.status,
      report: path.relative(root, reportPath),
      manifest: path.relative(root, manifestPath),
      threshold: options,
      counts: report.counts,
      generatedAt: report.generatedAt,
    };
    fs.writeFileSync(qaResultsPath, `${JSON.stringify(qa, null, 2)}\n`);
  }
  console.log(JSON.stringify(report, null, 2));
  if (strict && report.status !== 'verified') process.exitCode = 1;
}

if (args.has('--self-test')) {
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'suke-png-check-'));
  try {
    const check=(first,second)=>{
      const a=path.join(directory,'a.png'),b=path.join(directory,'b.png');
      fs.writeFileSync(a,encodeRgbaPng(1,1,Buffer.from(first)));
      fs.writeFileSync(b,encodeRgbaPng(1,1,Buffer.from(second)));
      return comparePng(a,b,null,{channelTolerance:8,allowedPixelRatio:0.005}).status;
    };
    assert.equal(check([255,0,0,0],[0,255,255,0]),'passed','invisible RGB must not produce a visual difference');
    assert.equal(check([255,147,0,26],[255,157,0,26]),'passed','low-alpha quantization must be compared in premultiplied space');
    assert.equal(check([255,147,0,255],[255,157,0,255]),'failed','opaque channel differences must retain the tolerance');
    assert.equal(check([0,0,0,0],[0,0,0,255]),'failed','alpha differences must remain visible');
    console.log('PNG comparison self-test passed (4 cases)');
  } finally { fs.rmSync(directory,{recursive:true,force:true}); }
} else { main(); }
