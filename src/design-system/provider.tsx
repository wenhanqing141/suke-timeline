import { defineComponent } from 'vue';
import { suKeCssVars } from '../tokens';

/** Vue boundary shared by documentation and application pages. */
export const SuKeDesignSystemProvider = defineComponent({
  name: 'SuKeDesignSystemProvider',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => <div {...attrs} style={suKeCssVars}>{slots.default?.()}</div>;
  },
});
