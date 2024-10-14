<script setup lang="ts">
import { ref } from "vue";

import { useCommonStore } from "@/stores/modules/common";
import { GLOBAL_VARS } from "@/global";

const commonStore = useCommonStore();
//
</script>

<template>
  This will be the Login screen.
  <div>Checking state management:</div>
  <div>
    {{ commonStore.stateCheck }}
  </div>
  <img class="pa-5 mt-2 logo-img" :src="GLOBAL_VARS.companyLogo" alt="logo" />
</template>
