// node --experimental-strip-types design-qa/workbench/timeline-model.mjs
import assert from 'node:assert/strict';
import {
  normalize,
  clock,
  retime,
  duration,
  end,
  canBind,
  removeItem,
  changeMode,
  trackOrder,
  occupancy,
  visibleAt,
  volumePatch,
  snap,
  summaryGeometry,
  relations,
  voiceTrack,
} from '../../src/templates/workbench/timelineModel.ts';
assert.equal(clock(0), '00:00');
assert.equal(clock(37.58), '00:37');
assert.equal(clock(59.99), '00:59');
assert.equal(clock(60), '01:00');
assert.equal(clock(1003), '16:43');
const items = ['frame', 'guide', 'video', 'star'].map((material, i) => ({
  id: material,
  material,
  mode: i ? 'custom' : 'follow',
  start: [0, 10, 12, 0][i],
  duration: [0, 3, 8, 4][i],
  lastVolume: 80,
  volume: 80,
}));
const base = normalize({
  items,
  voice: voiceTrack('对应节次。难度。', 37.58),
  effects: [
    { id: 'transition', start: 0, duration: 4 },
    { id: 'fade', start: 4, duration: 2.35 },
    { id: 'embedded', start: 6.35, duration: 23.65 },
  ],
  courseVisible: true,
  customDuration: null,
});
const get = (p, id) => p.items.find((o) => o.id === id);
assert.equal(duration(base), 37.58);
assert.equal(end(get(base, 'frame')), 37.58);
assert.equal(end(get(retime(base, 'star', 'move', 2), 'star')), 6);
assert.equal(end(get(retime(base, 'star', 'left', 2), 'star')), 4);
assert.equal(get(retime(base, 'frame', 'right', 15), 'frame').mode, 'custom');
assert.equal(retime(base, 'transition', 'move', 4), base);
const leftTrimmed = retime(base, 'video', 'left', 13.25);
assert.deepEqual(get(leftTrimmed, 'video'), { ...items[2], start: 13.25, duration: 6.75 });
const rightTrimmed = retime(leftTrimmed, 'video', 'right', 18);
assert.deepEqual(get(rightTrimmed, 'video'), { ...items[2], start: 13.25, duration: 4.75 });
assert.equal(visibleAt(get(rightTrimmed, 'video'), 13.24), false);
assert.equal(visibleAt(get(rightTrimmed, 'video'), 13.25), true);
assert.equal(visibleAt(get(rightTrimmed, 'video'), 18), false);
assert.equal(end(get(retime(rightTrimmed, 'video', 'move', 10), 'video')), 14.75);
assert.equal(get(retime(base, 'video', 'right', 11), 'video').duration, 0.01);
assert.equal(get(retime(base, 'video', 'left', 21), 'video').start, 19.99);
assert.equal(retime(base, 'embedded', 'right', 18), base);
assert.equal(retime(base, 'embedded', 'move', 20).effects[1].start, 4);
assert.equal(duration(retime(base, 'embedded', 'move', 20)), 43.65);
assert.equal(duration({ ...base, voice: [], courseVisible: false }), 20);
assert.equal(visibleAt(items[1], 13), false);
assert.equal(visibleAt(items[1], 10), true);
assert.equal(snap(base, items[3], 'move', 6.04, 6, 100).result, 6);
assert.equal(occupancy(items.slice(1))[2].count, 2);
let p = changeMode(base, 'frame', 'bind', 'video');
p = changeMode(p, 'star', 'bind', 'frame');
assert.equal(canBind(p, 'frame', 'star'), false);
assert.equal(canBind(p, 'video', 'guide'), false);
assert.equal(canBind(p, 'star', 'star'), false);
assert.equal(retime(p, 'frame', 'move', 4), p);
assert.equal(retime(p, 'frame', 'left', 14), p);
const stretched = retime(retime(p, 'video', 'left', 10), 'video', 'right', 39);
assert.equal(duration(stretched), 39);
for (const id of ['video', 'frame', 'star']) {
  assert.equal(get(stretched, id).start, 10);
  assert.equal(end(get(stretched, id)), 39);
}
assert.deepEqual([...relations(p.items, 'frame')], ['video', 'star']);
assert.deepEqual(
  trackOrder(p.items).map((x) => x.id),
  ['guide', 'video', 'frame', 'star'],
);
p = retime(p, 'video', 'move', 36);
assert.equal(duration(p), 44);
assert.equal(end(get(p, 'star')), 44);
const removed = removeItem(p, 'video');
assert.equal(get(removed, 'frame').mode, 'custom');
assert.equal(get(removed, 'star').target, 'frame');
assert.equal(get(removed, 'frame').start, 36);
assert.equal(duration(removed), 44);
assert.deepEqual(
  trackOrder(changeMode(changeMode(p, 'frame', 'custom'), 'star', 'custom').items).map((o) => o.id),
  items.map((o) => o.id),
);
const adjusted = { ...items[2], ...volumePatch(items[2], 35) };
const muted = { ...adjusted, ...volumePatch(adjusted, 0) };
assert.equal(muted.lastVolume, 35);
assert.equal(muted.volume, 0);
assert.deepEqual(volumePatch(muted, muted.lastVolume), { volume: 35, lastVolume: 35 });
assert.equal(duration({ ...base, items: [], effects: [], voice: [] }), 5);
// Visual separation must never change the real in/out times.
const closeSpans = [
  { start: 0, duration: 1 },
  { start: 1, duration: 0.01 },
  { start: 1.01, duration: 1 },
  { start: 3, duration: 1 },
];
const times = structuredClone(closeSpans);
for (const scale of [24, 30, 100]) {
  const bars = summaryGeometry(closeSpans, scale, 2);
  assert.ok(bars.every((bar, i) => bar.width >= 1 && (!i || bar.left - (bars[i - 1].left + bars[i - 1].width) >= 2)));
  assert.equal(bars.at(-1).left, 3 * scale);
}
assert.deepEqual(closeSpans, times);
console.log('All timeline model checks passed');
