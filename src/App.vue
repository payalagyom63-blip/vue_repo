<script setup lang="ts">
import { ref } from "vue";
import { useCommonStore } from "./stores/modules/common";

import Login from "@/views/pages/auth/views/Login.vue";
import AgLoader from "./views/components/AgLoader.vue";
import AgSnackbar from "./views/components/AgSnackbar.vue";

const commonStore = useCommonStore();

// temporary
const isLoggedIn = ref<boolean>(true);
</script>

<template>
  <Login />
  <router-view v-if="isLoggedIn" />
  <AgLoader :model-value="commonStore.isLoading" />
  <AgSnackbar />
</template>
