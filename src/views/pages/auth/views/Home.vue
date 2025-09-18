<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

import Child from "./Child.vue";
import EventChild from "./EventChild.vue";

const router = useRouter();

const name = ref<string>();
const address = ref<string>("Default Address (type and change it)");

const successMessage = ref<string>("");
const docName = ref<string>("");

const onUploadSuccess = () => {
  successMessage.value =
    "Uploaded Successfully, Listened to 'upload-success' event";
};

const getDocName = (event: any) => {
  docName.value = event;
};

const resetFields = () => {
  successMessage.value = "";
  docName.value = "";
};

const goToTestPage = () => {
  router.push({ name: "test" });
};
</script>

<template>
  <div class="wrapper">
    <Child v-model:name="name" v-model:address="address" />

    <h4 class="my-4 text-error">Parent Component (Home.vue)</h4>

    <v-row class="pa-4">
      <v-col cols="12" md="4">
        <v-text-field
          label="Name Parent"
          placeholder="Enter name..."
          v-model="name"
          clearable
        />
      </v-col>
      <v-col cols="12" md="4">
        <v-text-field
          label="Address Parent"
          placeholder="Enter address..."
          v-model="address"
          clearable
        />
      </v-col>
    </v-row>

    <EventChild
      @upload-success="onUploadSuccess()"
      @doc-name="(event) => getDocName(event)"
    />

    <h3 class="ma-4 text-error"><u>Display info in Parent component</u></h3>
    <h4 class="ma-4 text-info">{{ successMessage }}</h4>
    <h4 class="ma-4 text-primary">{{ docName }}</h4>

    <v-col cols="6">
      <v-btn @click="resetFields()" variant="outlined"> Reset Fields </v-btn>
    </v-col>

    <v-col cols="12" class="text-right">
      <v-btn @click="goToTestPage()">Go to Test Page</v-btn>
    </v-col>
  </div>
</template>

<style scoped>
.wrapper {
  margin: 20px;
  border: 1px solid blue;
  padding: 10px;
}
</style>
