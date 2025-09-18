<script setup lang="ts">
import { useCommonStore } from "./stores/modules/common";

const commonStore = useCommonStore();
</script>

<template>
  <router-view />
</template>
