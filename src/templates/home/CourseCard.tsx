import { defineComponent, ref } from 'vue';
import { SpecIconButton, SpecTag } from '../../components/FoundationComponents';
import { suKeTokens } from '../../tokens';
import { courseCardVariants, homeAsset, type HomeCourse } from './homeData';
import './home.css';

/** Narrow business component: only the six states used by the homepage. */
export const SpecCourseCard = defineComponent((props: {
  course: HomeCourse;
  onOpen?: (course: HomeCourse) => void;
  onMore?: (course: HomeCourse) => void;
}) => {
  const hovered = ref(false);
  return () => {
    const course = props.course;
    const masked = course.state === 'failed' || course.state === 'processing';
    const variant = courseCardVariants[course.state];
    const progress = Math.max(0, Math.min(100, course.progress ?? 60));
    const ratio = Math.max(0, Math.min(1, course.progressBarRatio ?? progress / 100));
    const status = course.state === 'editing' ? '编辑中' : course.state === 'saved' ? '转存成功' : course.state === 'save-failed' ? '转存失败' : '';
    return <article class={['spec-course-card', { 'is-hover': hovered.value }]} role="listitem" data-course-id={course.id} data-course-kind={course.kind}
      data-figma-node={hovered.value ? variant.hover : course.sourceNode ?? variant.normal} data-figma-variant={`${course.state}-${hovered.value ? 'hover' : 'default'}`}
      onMouseenter={() => hovered.value = true} onMouseleave={() => hovered.value = false}>
      <button type="button" class="spec-course-card__main" aria-label={`打开${course.title}`} onClick={() => props.onOpen?.(course)}>
        <span class="spec-course-card__cover">
          <img class="spec-course-card__image" src={course.cover} alt="" loading="lazy" decoding="async" />
          {masked && <span class="spec-course-card__mask">
            {course.state === 'failed'
              ? <span class="spec-course-card__failure"><img src={homeAsset('course-error.svg')} alt="" /><span><strong>解析/生成失败</strong><span>{course.failureReason ?? '失败原因很长很长'}</span></span></span>
              : <span class="spec-course-card__progress" style={{ '--course-progress': `${ratio * 100}%` }}><span><strong>解析中/生成中...</strong><span>{progress}%</span></span><span class="spec-course-card__progress-track"><span /></span></span>}
          </span>}
          {!masked && <span class="spec-course-card__id">ID：{course.displayId}</span>}
          {status && <SpecTag color={course.state === 'editing' ? 'blue' : course.state === 'saved' ? 'green' : 'red'} class={['spec-course-card__status', `is-${course.state}`]}>{status}</SpecTag>}
        </span>
        <span class="spec-course-card__details"><strong class="spec-course-card__title">{course.title}</strong><span class="spec-course-card__dates"><span>创建：{course.createdAt}</span><span>修改：{course.updatedAt}</span></span></span>
      </button>
      <SpecIconButton size={suKeTokens.size[24] as 24} class="spec-course-card__more" ariaLabel={`${course.title}的更多操作`}
        nodeId="1539:14269" icon={<img src={homeAsset('course-more-centered-glyph.svg')} alt="" />} onClick={() => props.onMore?.(course)} />
    </article>;
  };
}, { name: 'SpecCourseCard', props: ['course', 'onOpen', 'onMore'] });
