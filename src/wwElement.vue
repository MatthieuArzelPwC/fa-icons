<template>
  <component
    :is="tag"
    v-bind="properties"
    class="ww-fa-icon"
    :class="{ 'ww-fa-icon--link': hasLink && !isEditing }"
    :style="rootStyle"
  >
    <i v-if="iconClasses" :class="iconClasses" aria-hidden="true"></i>
  </component>
</template>

<script>
import { ensureFontAwesomeStylesheet, getIconClasses, getRenderingDocument } from './fontawesome.js';

export default {
  props: {
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  setup() {
    const { hasLink, properties, tag } = wwLib.wwElement.useLink();
    return { hasLink, properties, tag };
  },
  computed: {
    iconClasses() {
      return getIconClasses(this.content.iconName, this.content.variant);
    },
    rootStyle() {
      const style = {};

      if (typeof this.content.fontSize === 'number' && Number.isFinite(this.content.fontSize)) {
        style.fontSize = `${Math.max(0, this.content.fontSize)}px`;
      }

      if (typeof this.content.color === 'string' && this.content.color.trim()) {
        style.color = this.content.color;
      }

      return style;
    },
    isEditing() {
      /* wwEditor:start */
      return this.wwEditorState.editMode === wwLib.wwEditorHelper.EDIT_MODES.EDITION;
      /* wwEditor:end */
      // eslint-disable-next-line no-unreachable
      return false;
    },
  },
  mounted() {
    ensureFontAwesomeStylesheet(getRenderingDocument(this.$el));
  },
};
</script>

<style scoped>
.ww-fa-icon {
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.ww-fa-icon--link {
  cursor: pointer;
}
</style>
