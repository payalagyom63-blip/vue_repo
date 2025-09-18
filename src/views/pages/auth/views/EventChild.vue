<script setup lang="ts">
import { ref } from "vue";

// Event emitter
const emit = defineEmits<{
  "upload-success": [];
  "doc-name": [name: string];
}>();

// refs
const docName = ref<string>("");

// functions
const onUpload = (name: string) => {
  alert(`Document uploaded: ${name}`);
  //
  emit("upload-success");
  //
  emit("doc-name", name);
};
</script>

<template>
  <div>
    <h3 class="mt-10 text-success text-center">
      Event emit example (EventChild.vue)
    </h3>
    <v-row class="border border-lightsecondary mx-4 my-4 text-center">
      <v-col cols="6">
        <v-text-field
          label="Enter Doc Name (in Child component)"
          placeholder="type here..."
          v-model="docName"
          clearable
        />
      </v-col>
      <v-col cols="6">
        <v-btn @click="onUpload(docName)" color="info">
          Example Upload Button
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>
