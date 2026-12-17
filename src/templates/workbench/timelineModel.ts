// All editor times use seconds to the nearest hundredth. Derived intervals never set the page length.
export type MaterialKey = 'frame' | 'star' | 'guide' | 'video';
export type Placement = {
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  material?: MaterialKey;
};
export type Mode = 'follow' | 'custom' | 'bind';
export type Span = { start: number; duration: number };
export type Clip = Span & { id: string; name: string };
export type Material = Clip &
  Placement & {
    material: MaterialKey;
    mode: Mode;
    target?: string;
    volume: number;
    lastVolume: number;
    origin?: string;
  };
export type LessonPage = {
  slide: number | null;
  courseVisible: boolean;
  effects: Clip[];
  voice: Clip[];
  items: Material[];
  customDuration: number | null;
};
export type WorkbenchProject = { title: string; watermark: boolean; pages: LessonPage[] };
export type Edge = 'move' | 'left' | 'right';
export const round = (s: number) => Math.round((s + Number.EPSILON) * 100) / 100;
export const end = (item: Span) => round(item.start + item.duration);
export const fmt = (s: number) => round(s).toFixed(2);
export const clock = (s: number) =>
  Math.floor(s / 60)
    .toString()
    .padStart(2, '0') +
  ':' +
  Math.floor(s % 60).toString().padStart(2, '0');
export const latest = (clips: Span[]) => Math.max(0, ...clips.map(end));
export const visibleAt = (o: Span, t: number) => t >= o.start && t < end(o);
export const maySetDuration = (p: LessonPage) => !p.voice.length && (!p.effects.length || !p.courseVisible);
export const courseKey = (p: LessonPage) => JSON.stringify([p.slide, p.effects]);
export function minDuration(p: LessonPage) {
  return Math.max(
    1,
    latest(p.voice),
    p.courseVisible ? latest(p.effects) : 0,
    latest(p.items.filter((o) => o.mode === 'custom')),
  );
}
export function duration(p: LessonPage) {
  const custom = p.customDuration ?? (maySetDuration(p) && !p.items.some((o) => o.mode === 'custom') ? 5 : 0);
  return Math.max(minDuration(p), custom);
}
export function findClip(p: LessonPage, id: string): Material | Clip | undefined {
  return p.items.find((o) => o.id === id) ?? p.effects.find((o) => o.id === id) ?? p.voice.find((o) => o.id === id);
}
export const canTrim = (item: Material) => item.material !== 'video' && item.mode !== 'bind';
export function canBind(p: LessonPage, id: string, target: string) {
  const owner = p.items.find((o) => o.id === id);
  if (!owner || owner.material === 'video') return false;
  const visited = new Set([id]);
  let node = p.items.find((o) => o.id === target);
  while (node && !visited.has(node.id)) {
    if (!node.target) return true;
    visited.add(node.id);
    const parent: string = node.target;
    node = p.items.find((o) => o.id === parent);
  }
  return false;
}

// Resolve parent first for arbitrarily nested bindings, preserving the original drawing order.
export function normalize(p: LessonPage): LessonPage {
  const tail = duration(p);
  const byId = new Map(p.items.map((o) => [o.id, o]));
  const done = new Map<string, Material>();
  function resolve(o: Material): Material {
    if (done.has(o.id)) return done.get(o.id)!;
    let item = o;
    if (o.mode === 'follow') item = { ...o, start: 0, duration: tail };
    if (o.mode === 'bind' && o.target && byId.has(o.target)) {
      const parent = resolve(byId.get(o.target)!);
      item = { ...o, start: parent.start, duration: parent.duration };
    }
    done.set(o.id, item);
    return item;
  }
  return { ...p, items: p.items.map(resolve) };
}
export function trackOrder(items: Material[]) {
  const out: Material[] = [];
  const visit = (o: Material) => {
    out.push(o);
    items.filter((child) => child.target === o.id).forEach(visit);
  };
  items.filter((o) => !o.target).forEach(visit);
  return out;
}
export function relations(items: Material[], id: string) {
  const related = new Set<string>();
  let current = items.find((o) => o.id === id);
  while (current?.target) {
    const parent: string = current.target;
    related.add(parent);
    current = items.find((o) => o.id === parent);
  }
  const descendants = new Set([id]);
  for (const o of trackOrder(items)) {
    if (o.target && descendants.has(o.target)) {
      descendants.add(o.id);
      related.add(o.id);
    }
  }
  return related;
}
/** Layout ordered summary segments in pixels, leaving the underlying time intervals intact.
 * Sub-pixel spans stay visible without obscuring the following segment. */
export function summaryGeometry(spans: readonly Span[], scale: number, gap: number) {
  let nextLeft = 0;
  return spans.map((span, index) => {
    const left = Math.max(nextLeft, Math.round(span.start * scale));
    const next = spans[index + 1];
    const limit = next ? Math.round(next.start * scale) - gap : Infinity;
    const right = Math.max(left + 1, Math.min(Math.round(end(span) * scale), limit));
    nextLeft = right + gap;
    return { left, width: right - left };
  });
}

export function occupancy(items: Material[]) {
  const cuts = [...new Set(items.flatMap((o) => [o.start, end(o)]))].sort((a, b) => a - b);
  return cuts
    .slice(1)
    .map((finish, i) => ({
      start: cuts[i],
      duration: round(finish - cuts[i]),
      count: items.filter((o) => visibleAt(o, cuts[i])).length,
    }))
    .filter((s) => s.count);
}
export function updateItem(p: LessonPage, id: string, patch: Partial<Material>) {
  return normalize({ ...p, items: p.items.map((o) => (o.id === id ? { ...o, ...patch } : o)) });
}
export function changeMode(p: LessonPage, id: string, mode: Mode, target?: string) {
  const item = p.items.find((o) => o.id === id);
  if (!item || item.material === 'video' || (mode === 'bind' && (!target || !canBind(p, id, target)))) return p;
  return updateItem(p, id, { mode, target: mode === 'bind' ? target : undefined });
}
export function removeItem(p: LessonPage, id: string) {
  const items = p.items
    .filter((o) => o.id !== id)
    .map((o) => (o.target === id ? { ...o, mode: 'custom' as const, target: undefined } : o));
  return normalize({ ...p, items });
}

// Keep narration in script order. Gaps absorb movement before the next sentence needs to shift.
function moveVoice(p: LessonPage, index: number, value: number): LessonPage {
  const start = Math.max(value, index ? end(p.voice[index - 1]) : 0);
  if (start === p.voice[index].start) return p;
  const voice = p.voice.slice();
  voice[index] = { ...voice[index], start };
  for (let i = index + 1; i < voice.length; i++) {
    const earliest = end(voice[i - 1]);
    if (voice[i].start >= earliest) break;
    voice[i] = { ...voice[i], start: earliest };
  }
  return normalize({ ...p, voice });
}

export function retime(p: LessonPage, id: string, edge: Edge, seconds: number): LessonPage {
  const clip = findClip(p, id);
  if (!clip || id === 'transition' || !Number.isFinite(seconds)) return p;
  const value = round(Math.max(0, seconds));
  if (!('material' in clip)) {
    if (edge !== 'move' || value === clip.start) return p;
    const voiceIndex = p.voice.indexOf(clip);
    if (voiceIndex !== -1) return moveVoice(p, voiceIndex, value);
    return normalize({ ...p, effects: p.effects.map((e) => (e.id === id ? { ...e, start: value } : e)) });
  }
  if (edge === 'move' ? clip.mode === 'bind' : !canTrim(clip)) return p;
  const start = edge === 'move' ? value : edge === 'left' ? Math.min(value, round(end(clip) - 0.01)) : clip.start;
  const length = edge === 'move' ? clip.duration : Math.max(0.01, round((edge === 'left' ? end(clip) : value) - start));
  if (clip.start === start && clip.duration === length) return p;
  return updateItem(p, id, { start, duration: length, mode: 'custom' });
}
export function snap(p: LessonPage, clip: Clip, edge: Edge, value: number, now: number, scale: number) {
  const other = [...(p.courseVisible ? p.effects : []), ...p.items].filter((o) => o.id !== clip.id);
  const marks = [0, now, duration(p), ...other.flatMap((o) => [o.start, end(o)])];
  let distance = 7 / scale,
    result = value,
    mark: number | undefined;
  for (const t of edge === 'move' ? [value, value + clip.duration] : [value])
    for (const m of marks) {
      if (Math.abs(m - t) < distance && value + m - t >= 0) {
        result = value + m - t;
        distance = Math.abs(m - t);
        mark = m;
      }
    }
  return { result, mark };
}
export function volumePatch(o: Material, value: number) {
  const volume = Math.max(0, Math.min(100, Math.round(value)));
  return { volume, lastVolume: volume || o.volume || o.lastVolume || 80 };
}
export function voiceTrack(text: string, length?: number): Clip[] {
  const chunks = text
    .trim()
    .split(/(?<=[，。！？；,.!?])|\n/u)
    .map((s) => s.trim())
    .filter(Boolean);
  const weights = chunks.map((s) => Math.max(4, Array.from(s).length));
  const total = weights.reduce((a, b) => a + b, 0);
  const duration = length ?? Math.max(1, round(total / 4));
  let t = 0,
    sum = 0;
  return chunks.map((name, i) => {
    const start = t;
    sum += weights[i];
    t = round((duration * sum) / total);
    return { id: 'voice-' + i, name, start, duration: round(t - start) };
  });
}
