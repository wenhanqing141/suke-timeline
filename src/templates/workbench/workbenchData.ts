import { workbenchSize } from './workbenchTokens';
import {
  normalize,
  voiceTrack,
  type LessonPage,
  type Material,
  type MaterialKey,
  type Placement,
  type WorkbenchProject,
} from './timelineModel';
export type { WorkbenchProject, Placement, MaterialKey } from './timelineModel';

export const asset = (file: string) => `${import.meta.env.BASE_URL}figma-assets/workbench/${file}`;
export const materials = {
  frame: { name: '人物框2.png', image: asset('botanical-frame.png'), type: '图片' },
  star: { name: '星形素材.png', image: asset('star.png'), type: '图片' },
  guide: { name: '教学指引.gif', image: asset('guide.gif'), type: 'GIF' },
  video: { name: '示例视频.mp4', image: asset('lesson-poster.png'), type: '视频' },
} as const;
export const slides = Array.from({ length: 6 }, (_, i) => ({
  number: i + 1,
  node: i === 0 ? '14551:4890' : `14551:${4892 + i}`,
  thumbnail: asset(`slide-${i + 1}.png`),
  image: asset(i === 0 ? 'cover.png' : `page-${i + 1}.png`),
}));
export const tools = [
  ['avatar', '数字人'],
  ['voice', '音色'],
  ['ppt', 'PPT样式'],
  ['background', '背景'],
  ['subtitle', '字幕'],
  ['material', '素材库'],
  ['layers', '图层'],
] as const;

export type TimelineContext = {
  /** Zero-based index into the slide list. */
  slideIndex: number;
  slideCount: number;
  placement: Readonly<Placement> | null;
  selectSlide: (index: number) => void;
};

export const initialPlacement: Placement = { x: 817, y: 278, width: 200, height: 200, angle: 0 };

export function makeItem(key: MaterialKey, id: string, now: number, length = 8): Material {
  const layout = {
    frame: initialPlacement,
    star: { x: 148, y: 116, width: 136, height: 136, angle: 0 },
    guide: { x: 115, y: 396, width: 320, height: 180, angle: 0 },
    video: { x: 340, y: 326, width: 432, height: 243, angle: 0 },
  };
  const follow = key === 'frame' || key === 'star';
  return {
    ...layout[key],
    material: key,
    id,
    name: materials[key].name,
    mode: follow ? 'follow' : 'custom',
    start: follow ? 0 : now,
    duration: follow ? 0 : key === 'guide' ? 3 : length,
    volume: 80,
    lastVolume: 80,
  };
}
export function makePage(slide: number | null): LessonPage {
  const blank = slide === null;
  const dynamic = slide !== null && slide !== 2;
  const page: LessonPage = {
    slide,
    courseVisible: !blank,
    customDuration: null,
    effects: dynamic
      ? [
          { id: 'transition', name: '切页动效', start: 0, duration: 4 },
          { id: 'fade', name: '淡入', start: 4, duration: 2.35 },
          { id: 'embedded', name: '视频.mp4', start: 6.35, duration: 23.65 },
        ]
      : [],
    voice: dynamic
      ? voiceTrack('欢迎大家。今天我们学习，如何运用留白，突出页面重点。请看演示。一起练习吧。', 37.58)
      : [],
    items: [],
  };
  if (slide === 0 || slide === 4) {
    const image = makeItem('frame', 'image-1', 0);
    const gif = makeItem('guide', 'gif-1', 10);
    if (slide === 0) gif.name = '教学指引-巧用留白突出页面重点.gif';
    const video = { ...makeItem('video', 'video-1', 12), name: '课堂演示.mp4' };
    if (slide === 4) {
      gif.mode = 'bind';
      gif.target = image.id;
    }
    page.items = slide === 0 ? [image, gif, video] : [image, video, gif];
  }
  if (slide === 3) page.items = [makeItem('star', 'image-1', 0)];
  return normalize(page);
}
export const createProject = (): WorkbenchProject => ({
  title: '灰白极简风格课件',
  watermark: false,
  pages: slides.map((_, i) => makePage(i)),
});
export function constrain(box: Placement): Placement {
  const bound = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n)));
  const width = bound(box.width, 16, workbenchSize.slideWidth);
  const height = bound(box.height, 16, workbenchSize.slideHeight);
  return {
    ...box,
    width,
    height,
    angle: Math.round(box.angle) % 360,
    x: bound(box.x, 0, workbenchSize.slideWidth - width),
    y: bound(box.y, 0, workbenchSize.slideHeight - height),
  };
}
