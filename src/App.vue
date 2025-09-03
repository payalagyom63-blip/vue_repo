<script setup lang="ts">
import { useCommonStore } from "./stores/modules/common";

import Login from "@/views/pages/auth/views/Login.vue";

const commonStore = useCommonStore();
</script>

<template>
  <router-view />
</template>
