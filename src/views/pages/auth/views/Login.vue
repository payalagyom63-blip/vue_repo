<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useCommonStore } from "@/stores/modules/common";

import { GLOBAL_VARS } from "@/global";

const commonStore = useCommonStore();
const router = useRouter();

const username = ref("");
const password = ref("");
const error = ref("");

const submitLogin = () => {
  if (username.value === "admin" && password.value === "admin") {
    router.push("/home");
  } else {
    error.value = "Invalid credentials";
  }
};
</script>

<template>
  <div class="d-flex flex-column align-center justify-center h-screen">
    <h2 class="mb-8">Login</h2>

    <!-- Store check (temporary for testing) -->
    <div class="mb-4">StateCheck: {{ commonStore.stateCheck }}</div>

    <!-- Login form -->
    <v-row class="mt-10 justify-center" align="center">
      <v-col cols="6">
        <v-text-field v-model="username" label="Username" outlined />
      </v-col>
      <v-col cols="6">
        <v-text-field
          v-model="password"
          label="Password"
          type="password"
          outlined
        />
      </v-col>
    </v-row>

    <v-btn color="info" variant="outlined" class="mt-8" @click="submitLogin()">
      Login
    </v-btn>
    <div v-if="error" class="text-red mt-4">{{ error }}</div>

    <!-- <img
      class="pa-5 mt-4 logo-img"
      :src="GLOBAL_VARS.companyLogo"
      alt="logo"
      height="80"
    /> -->
  </div>
</template>
