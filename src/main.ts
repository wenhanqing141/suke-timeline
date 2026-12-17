import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import 'element-plus/dist/index.css';
import './styles.css';
import './vue-migration.css';
import './docs/docs-layout.css';
import './docs/overview.css';
import App from './App.vue';
import { suKeCssVars } from './tokens';

// Element Plus popovers are teleported to body; keep them on the same tokens.
for (const [name, value] of Object.entries(suKeCssVars)) {
  document.documentElement.style.setProperty(name, String(value));
}

createApp(App).use(ElementPlus, { locale: zhCn }).mount('#app');
