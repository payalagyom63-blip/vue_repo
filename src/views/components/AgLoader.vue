<script lang="ts" setup>
import { computed } from "vue";

interface Props {
  modelValue: any;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
});
const emit = defineEmits(["update:modelValue"]);

const value = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});

defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <v-overlay v-model:model-value="value" class="align-center justify-center">
    <v-progress-circular v-bind="$attrs" />
  </v-overlay>
</template>
