import { defineComponent, onMounted, onUnmounted, ref, watch } from 'vue';

/**
 * Figma FILL mode for an individual course image or a transparent material.
 * Native image layout rounds a fractional crop to the nearest device pixel.
 * Keep the fractional crop and smooth large reductions so fine lines survive.
 */
export const ImageFill = defineComponent((props: { src: string; density: number; alt?: string; thumbnail?: boolean }) => {
  const canvas = ref<HTMLCanvasElement>();
  const image = ref<HTMLImageElement>();
  let observer: ResizeObserver;
  function paint() {
    const target = canvas.value, source = image.value;
    if (!target?.clientWidth || !target.clientHeight || !source?.naturalWidth) return;
    const bounds = props.thumbnail ? target.getBoundingClientRect() : null;
    const ctx = target.getContext('2d');
    if (!ctx) return;
    target.width = Math.round(target.clientWidth * props.density);
    target.height = Math.round(target.clientHeight * props.density);
    const scale = Math.max(target.width / source.naturalWidth, target.height / source.naturalHeight);
    const w = source.naturalWidth * scale, h = source.naturalHeight * scale;
    // A centered thumbnail can land between physical pixels. Canvas origins snap to
    // whole pixels, so preserve the remainder inside the untransformed card.
    const offset = (position = 0) => position * props.density - Math.round(position * props.density);
    ctx.imageSmoothingQuality = scale < 1 && !props.thumbnail ? 'high' : 'low';
    ctx.drawImage(source, (target.width - w) / 2 + offset(bounds?.x), (target.height - h) / 2 + offset(bounds?.y), w, h);
  }
  watch(() => props.density, paint, { flush: 'post' });
  onMounted(() => {
    observer = new ResizeObserver(paint);
    observer.observe(canvas.value!);
    if (props.thumbnail && canvas.value?.parentElement) observer.observe(canvas.value.parentElement);
  });
  onUnmounted(() => observer.disconnect());
  return () => <canvas ref={canvas} role={props.alt ? 'img' : undefined} aria-label={props.alt}>
    <img ref={image} src={props.src} alt="" draggable={false} onLoad={paint} />
  </canvas>;
}, { name: 'WorkbenchImageFill', props: ['src', 'density', 'alt', 'thumbnail'] });
