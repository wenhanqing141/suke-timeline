import { defineComponent, nextTick, onMounted, onUnmounted, ref, useId, type VNodeChild } from 'vue';
import { SpecDropdownList, SpecMenuItem, SpecOption } from '../components';
import { suKeTokens } from '../tokens';
import './app-shell.css';

const asset = (name: string) => `/figma-assets/app-shell/${name}`;

export type AppShellNavigationItem = {
  key: string;
  label: string;
  icon: string;
  sourceNode?: string;
};

export const appShellNavigation: AppShellNavigationItem[] = [
  { key: 'home', label: '首页', icon: asset('home.svg'), sourceNode: '1530:5082' },
  { key: 'courses', label: '我的课程', icon: asset('courses.svg'), sourceNode: '1530:5083' },
  { key: 'benefits', label: '我的权益', icon: asset('benefits.svg'), sourceNode: '1530:5084' },
  { key: 'permissions', label: '权限管理', icon: asset('permissions.svg'), sourceNode: '1530:5085' },
];

export type AppShellAccountAction = 'personal-space' | 'switch-organization' | 'manual' | 'logout';
const accountActions: { key: AppShellAccountAction; label: string; icon: string }[] = [
  { key: 'personal-space', label: '个人空间', icon: asset('account-personal-space.svg') },
  { key: 'switch-organization', label: '切换单位', icon: asset('account-switch-organization.svg') },
  { key: 'manual', label: '操作手册', icon: asset('account-manual.svg') },
  { key: 'logout', label: '退出登录', icon: asset('account-logout.svg') },
];

/** Product frame only. Page templates are supplied through the default slot. */
export const SuKeAppShell = defineComponent((props: {
  activeKey?: string;
  defaultActiveKey?: string;
  items?: AppShellNavigationItem[];
  accountName?: string;
  avatar?: string;
  videoQuota?: string;
  threeDQuota?: string;
  onNavigate?: (key: string) => void;
  onAccountClick?: () => void;
  onAccountAction?: (action: AppShellAccountAction) => void;
}, { slots }) => {
  const selection = ref(props.defaultActiveKey ?? 'home');
  const accountOpen = ref(false);
  const accountHovered = ref(false);
  const accountAnchor = ref<HTMLDivElement>();
  const accountButton = ref<HTMLButtonElement>();
  const accountMenuId = `suke-account-menu-${useId()}`;
  const menuButtons = () => Array.from(accountAnchor.value?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []);
  const closeAccount = (restoreFocus = false) => {
    accountOpen.value = false;
    if (restoreFocus) nextTick(() => accountButton.value?.focus());
  };
  const openAccount = (last = false) => {
    accountOpen.value = true;
    nextTick(() => {
      const buttons = menuButtons();
      (last ? buttons.at(-1) : buttons[0])?.focus();
    });
  };
  const toggleAccount = () => {
    if (accountOpen.value) closeAccount(true);
    else openAccount();
    props.onAccountClick?.();
  };
  const chooseAccountAction = (action: AppShellAccountAction) => {
    closeAccount(true);
    props.onAccountAction?.(action);
  };
  const accountKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && accountOpen.value) {
      event.preventDefault();
      event.stopPropagation();
      closeAccount(true);
    } else if (event.key === 'Tab') {
      closeAccount();
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      if (!accountOpen.value && !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      if (!accountOpen.value) return openAccount(event.key === 'ArrowUp');
      const buttons = menuButtons();
      const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
      const target = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[target]?.focus();
    }
  };
  const outsideAccount = (event: PointerEvent) => {
    if (accountOpen.value && event.target instanceof Node && !accountAnchor.value?.contains(event.target)) closeAccount();
  };
  const blurAccount = () => closeAccount();
  onMounted(() => {
    document.addEventListener('pointerdown', outsideAccount);
    window.addEventListener('blur', blurAccount);
  });
  onUnmounted(() => {
    document.removeEventListener('pointerdown', outsideAccount);
    window.removeEventListener('blur', blurAccount);
  });
  const navigate = (key: string) => {
    selection.value = key;
    props.onNavigate?.(key);
  };
  const accountContents = (): VNodeChild => <>
    <img class="suke-app-shell__avatar" src={props.avatar ?? asset('avatar.png')} alt="" width={suKeTokens.size[32]} height={suKeTokens.size[32]} />
    <span class="suke-app-shell__account-label">{props.accountName ?? '温汉清'}<img src={asset('account-arrow.svg')} alt="" /></span>
  </>;
  return () => <div class="suke-app-shell" data-figma-node={accountOpen.value ? '1536:14141' : '1530:5071'}>
    <aside class="suke-app-shell__sidebar" aria-label="产品侧边栏" data-figma-node="1530:5072">
      <div class="suke-app-shell__brand" data-figma-node="1530:5073">
        <img class="suke-app-shell__logo" src={asset('logo.png')} alt="" width={suKeTokens.size[32]} height={suKeTokens.size[32]} />
        <img class="suke-app-shell__wordmark" src={asset('wordmark.svg')} alt="泛雅速课" />
      </div>
      <nav class="suke-app-shell__navigation" aria-label="产品导航" data-figma-node="1530:5080">
        <div class="suke-app-shell__menu" data-figma-node="1530:5081">
          {(props.items ?? appShellNavigation).map(item => {
            const selected = (props.activeKey ?? selection.value) === item.key;
            return <SpecMenuItem key={item.key} class="suke-app-shell__menu-item" state={selected ? 'selected' : 'default'}
              aria-current={selected ? 'page' : undefined} data-shell-key={item.key} data-shell-source={item.sourceNode}
              onClick={() => navigate(item.key)}
              icon={<span class="suke-app-shell__menu-icon" style={{ maskImage: `url("${item.icon}")` }} aria-hidden="true" />}>
              {item.label}
            </SpecMenuItem>;
          })}
        </div>
      </nav>
      <div class="suke-app-shell__footer" data-figma-node="1530:5086">
        {slots.footer ? slots.footer() : <>
          <div class="suke-app-shell__quota" aria-label="可用额度" data-figma-node="1530:5088">
            <img class="suke-app-shell__quota-background" src={asset('quota-background.svg')} alt="" aria-hidden="true" />
            <div class="suke-app-shell__quota-row"><span><img src={asset('quota-video.svg')} alt="" />视频速课</span><span>{props.videoQuota ?? '200/300 分钟'}</span></div>
            <div class="suke-app-shell__quota-row"><span><img src={asset('quota-three-d.svg')} alt="" />3D速课</span><span>{props.threeDQuota ?? '200/300 分钟'}</span></div>
          </div>
          <div class="suke-app-shell__account-anchor" ref={accountAnchor} onKeydown={accountKeydown}>
            <button type="button" ref={accountButton} class={['suke-app-shell__account', { 'is-active': accountOpen.value || accountHovered.value }]}
              aria-label={`账号：${props.accountName ?? '温汉清'}`} aria-haspopup="menu" aria-expanded={accountOpen.value} aria-controls={accountMenuId}
              data-figma-node={accountOpen.value ? '1536:14174' : accountHovered.value ? '1530:4658' : '1530:5104'}
              data-figma-component={accountOpen.value || accountHovered.value ? '1530:4658' : '1530:4653'}
              data-figma-variant={accountOpen.value ? 'selected' : accountHovered.value ? 'hover' : 'default'}
              onMouseenter={() => accountHovered.value = true} onMouseleave={() => accountHovered.value = false} onClick={toggleAccount}>{accountContents()}</button>
            {accountOpen.value && <SpecDropdownList count={4} class="suke-app-shell__account-menu" id={accountMenuId} role="menu" aria-label="用户菜单" data-figma-node="1536:14226">
              {accountActions.map(action => <SpecOption key={action.key} role="menuitem" tabindex={-1} data-account-action={action.key}
                icon={<img src={action.icon} alt="" />} onClick={() => chooseAccountAction(action.key)}>{action.label}</SpecOption>)}
            </SpecDropdownList>}
          </div>
        </>}
      </div>
    </aside>
    <main class="suke-app-shell__content" aria-label="页面内容" data-figma-node="1530:5105">{slots.default?.()}</main>
  </div>;
}, { name: 'SuKeAppShell', props: ['activeKey', 'defaultActiveKey', 'items', 'accountName', 'avatar', 'videoQuota', 'threeDQuota', 'onNavigate', 'onAccountClick', 'onAccountAction'] });
