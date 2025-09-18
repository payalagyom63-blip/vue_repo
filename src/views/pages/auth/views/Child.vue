<script setup lang="ts">
import { ref, defineModel } from "vue";

// v-models
const name = defineModel<string>("name", { default: "" });
const address = defineModel<string>("address", { default: "" });

const resetFields = () => {
  name.value = "";
  address.value = "";
};
</script>

<template>
  <div>
    <h3 class="mt-10 text-success text-center">Two-way binding example:</h3>
    <h4 class="my-5 text-primary">Child component (Child.vue)</h4>

    <v-row>
      <v-col cols="12" md="4">
        <v-text-field
          label="Name Child"
          placeholder="Enter name..."
          v-model="name"
          clearable
        />
      </v-col>

      <v-col cols="12" md="4">
        <v-text-field
          label="Address Child"
          placeholder="Enter address..."
          v-model="address"
          clearable
        />
      </v-col>

      <v-col cols="12" md="4">
        <v-btn @click="resetFields()" variant="tonal">
          Clear all Text from Child</v-btn
        >
      </v-col>
    </v-row>
  </div>
</template>
