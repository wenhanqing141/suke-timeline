import { defineComponent, onUnmounted, ref } from 'vue';
import { SpecMessage } from '../../components';
import { SuKeAppShell } from '../../layouts/SuKeAppShell';
import { SuKeHomeTemplate } from './SuKeHomeTemplate';
import { homeCreateEntries, homeKinds } from './homeData';

/** Demo host: business destinations are callbacks, with feedback only in the preview. */
export const HomeTemplatePreview = defineComponent(() => {
  const message = ref('');
  let timer: ReturnType<typeof setTimeout>;
  const notify = (text: string) => {
    message.value = text;
    clearTimeout(timer);
    timer = setTimeout(() => message.value = '', 2400);
  };
  onUnmounted(() => clearTimeout(timer));
  return () => <>
    <SuKeAppShell activeKey="home" onNavigate={key => notify(`已选择${({ home: '首页', courses: '我的课程', benefits: '我的权益', permissions: '权限管理' } as Record<string, string>)[key] ?? key}`)}
      onAccountAction={action => notify(`已选择${({ 'personal-space': '个人空间', 'switch-organization': '切换单位', manual: '操作手册', logout: '退出登录' })[action]}`)}>
      <SuKeHomeTemplate onCreate={kind => notify(`已选择${homeCreateEntries.find(entry => entry.kind === kind)!.title}`)}
        onShowAll={kind => notify(`已选择全部${homeKinds.find(item => item.key === kind)!.label}`)}
        onOpenCourse={course => notify(`打开课程：${course.title}（预览）`)} onCourseMore={course => notify(`${course.title}：更多操作（预览）`)} />
    </SuKeAppShell>
    {message.value && <div class="suke-home-preview-notice" role="status"><SpecMessage type="success">{message.value}</SpecMessage></div>}
  </>;
}, { name: 'HomeTemplatePreview' });
