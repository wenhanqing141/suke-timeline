export type HomeCourseKind = 'video' | 'three-d' | 'interactive';
export type HomeCourseState = 'complete' | 'processing' | 'failed' | 'editing' | 'saved' | 'save-failed';
export type HomeCourse = {
  id: string;
  displayId: string;
  title: string;
  kind: HomeCourseKind;
  state: HomeCourseState;
  cover: string;
  createdAt: string;
  updatedAt: string;
  failureReason?: string;
  progress?: number;
  progressBarRatio?: number;
  sourceNode?: string;
};

export const homeReferenceViewport = { width: 1920, height: 1080 } as const;
export const homeAsset = (name: string) => `/figma-assets/home/${name}`;
export const homeKinds: { key: HomeCourseKind; label: string; icon: string }[] = [
  { key: 'video', label: '视频速课', icon: homeAsset('tab-video-glyph.svg') },
  { key: 'three-d', label: '3D速课', icon: homeAsset('tab-3d.svg') },
  { key: 'interactive', label: '交互速课', icon: homeAsset('tab-interactive.svg') },
];
export const homeCreateEntries = [
  { kind: 'video', title: '制作视频速课', description: 'AI生成/上传PPT以创建视频速课', image: homeAsset('create-video.png'), background: homeAsset('video-glass.png'), node: '1531:9620' },
  { kind: 'three-d', title: '创建3D速课', description: '上传PPT创建具有3D场景的速课', image: homeAsset('create-3d.png'), background: homeAsset('three-d-glass.png'), node: '1531:9652' },
  { kind: 'interactive', title: '制作交互速课', description: '输入提示文本或大纲，制作可交互的速课课堂', image: homeAsset('create-interactive.png'), background: homeAsset('interactive-glass.png'), node: '1531:9684' },
] satisfies {kind: HomeCourseKind; title: string; description: string; image: string; background: string; node: string}[];

export const courseCardVariants: Record<HomeCourseState, { normal: string; hover: string }> = {
  complete: { normal: '185:10962', hover: '185:10971' },
  processing: { normal: '185:11006', hover: '185:11021' },
  failed: { normal: '185:11037', hover: '185:11053' },
  editing: { normal: '185:11070', hover: '185:11080' },
  saved: { normal: '185:11195', hover: '185:11205' },
  'save-failed': { normal: '185:11221', hover: '185:11231' },
};

// The default video collection preserves all 18 cards and their order in 1531:9616.
const referenceStates: HomeCourseState[] = ['failed', 'processing', 'editing', 'saved', 'save-failed', ...Array<HomeCourseState>(13).fill('complete')];
const fixture = (kind: HomeCourseKind, states: HomeCourseState[]): HomeCourse[] => states.map((state, index) => ({
  id: `${kind}-${index + 1}`, displayId: '12345', title: '课程名称', kind, state,
  cover: homeAsset('course-cover.png'), createdAt: '2024-01-15 14:30:00', updatedAt: '2024-01-15 14:30:00',
  failureReason: '失败原因很长很长', progress: 60,
  // The reference explicitly labels 60%, but its fill is 170/250. Keep this fixture exact.
  progressBarRatio: 170 / 250,
  sourceNode: kind === 'video' ? `1531:${9727 + index}` : undefined,
}));
export const homeDemoCourses: HomeCourse[] = [
  ...fixture('video', referenceStates),
  ...fixture('three-d', ['processing', 'complete', 'editing', 'saved', 'save-failed', 'complete']),
  ...fixture('interactive', ['editing', 'complete', 'failed']),
];
