import { computed, defineComponent, ref, useId } from 'vue';
import { SpecTabs, SpecTextButton } from '../../components/FoundationComponents';
import { SpecCourseCard } from './CourseCard';
import { homeAsset, homeCreateEntries, homeDemoCourses, homeKinds, type HomeCourse, type HomeCourseKind } from './homeData';
import './home.css';

/** Content-only page template. SuKeAppShell owns the navigation and viewport. */
export const SuKeHomeTemplate = defineComponent((props: {
  courses?: HomeCourse[];
  activeKind?: HomeCourseKind;
  defaultKind?: HomeCourseKind;
  onKindChange?: (kind: HomeCourseKind) => void;
  onCreate?: (kind: HomeCourseKind) => void;
  onShowAll?: (kind: HomeCourseKind) => void;
  onOpenCourse?: (course: HomeCourse) => void;
  onCourseMore?: (course: HomeCourse) => void;
}) => {
  const current = ref<HomeCourseKind>(props.defaultKind ?? 'video');
  const activeKind = computed(() => props.activeKind ?? current.value);
  const index = computed(() => Math.max(0, homeKinds.findIndex(kind => kind.key === activeKind.value)));
  const courses = computed(() => (props.courses ?? homeDemoCourses).filter(course => course.kind === activeKind.value));
  const panelId = `home-courses-${useId()}`;
  const changeKind = (next: number) => {
    const kind = homeKinds[next].key;
    current.value = kind;
    props.onKindChange?.(kind);
  };
  return () => <div class="suke-home" data-figma-node="1531:9618">
    <section class="suke-home__create" aria-label="创建速课" data-figma-node="1531:9619">
      {homeCreateEntries.map(entry => <button type="button" key={entry.kind} class={['suke-home-create', `suke-home-create--${entry.kind}`]}
        data-figma-node={entry.node} aria-label={entry.title} style={{ backgroundImage: `url("${entry.background}")` }} onClick={() => props.onCreate?.(entry.kind)}>
        <span class="suke-home-create__content"><span class="suke-home-create__text"><span class="suke-home-create__heading"><strong>{entry.title}</strong>{entry.kind === 'interactive' && <span class="suke-home-create__beta">Beta</span>}</span><span class="suke-home-create__description">{entry.description}</span></span><span class="suke-home-create__arrow" aria-hidden="true"><img src={homeAsset('create-arrow.svg')} alt="" /></span></span>
        <img class="suke-home-create__art" src={entry.image} alt="" />
      </button>)}
    </section>
    <section class="suke-home__tasks" aria-label="近期任务">
      <header class="suke-home__tasks-header" data-figma-node="1531:9719">
        <h2>近期任务</h2>
        <SpecTabs class="suke-home__tabs" variant="capsule-group" capsuleGroup="large" items={homeKinds.map(kind => kind.label)}
          icons={homeKinds.map(kind => <span class={['suke-home__tab-icon', `suke-home__tab-icon--${kind.key}`]} style={{ maskImage: `url("${kind.icon}")` }} />)}
          activeIndex={index.value} onChange={changeKind} panelId={panelId} aria-label="近期任务类型" />
        <SpecTextButton class="suke-home__all" icon={<span class="suke-home__all-icon" aria-hidden="true"><img src={homeAsset('arrow-right-glyph.svg')} alt="" /></span>} onClick={() => props.onShowAll?.(activeKind.value)}>全部</SpecTextButton>
      </header>
      <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-tab-${index.value}`} data-kind={activeKind.value}>
        <div class="suke-home__course-grid" role="list" aria-label={`${homeKinds[index.value].label}课程`} data-figma-node="1531:9726">
          {courses.value.map(course => <SpecCourseCard key={course.id} course={course} onOpen={props.onOpenCourse} onMore={props.onCourseMore} />)}
        </div>
      </div>
    </section>
  </div>;
}, { name: 'SuKeHomeTemplate', props: ['courses', 'activeKind', 'defaultKind', 'onKindChange', 'onCreate', 'onShowAll', 'onOpenCourse', 'onCourseMore'] });
