<script setup lang="ts">
import {
  IconAlertCircleFilled,
  IconCircleCheckFilled,
} from "@tabler/icons-vue";
import { useCommonStore } from "@/stores/modules/common";

const commonStore = useCommonStore();

const ICON_PROPS = {
  size: 21,
  "stroke-width": "1.5",
  style: { minWidth: "21px" },
};
</script>

<template>
  <v-snackbar
    v-model="commonStore.showAlert"
    :timeout="commonStore.alertTimeout"
    :color="commonStore.alertColor"
    :multi-line="commonStore.alertMultiLine"
  >
    <div class="d-flex align-center justify-start">
      <IconCircleCheckFilled
        v-if="commonStore.alertColor === 'success'"
        v-bind="ICON_PROPS"
      />
      <IconAlertCircleFilled v-else v-bind="ICON_PROPS" />
      <span class="font-weight-semibold text-h6 ml-2">
        {{ commonStore.alertMessage }}
      </span>
    </div>
  </v-snackbar>
</template>
