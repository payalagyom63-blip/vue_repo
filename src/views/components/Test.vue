<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const backToHome = () => {
  router.push({ name: "home" });
};
</script>

<template>
  <v-sheet
    rounded="md"
    class="d-flex flex-column pa-2 ma-5 border"
    style="height: 95vh"
    elevation="20"
  >
    <v-row class="ma-2">
      <v-col cols="12" class="text-left">
        <v-btn @click="backToHome()" variant="tonal">Back to Home</v-btn>
      </v-col>
      <v-col cols="12" md="8" class="text-left border-error border">
        <ul class="text-primary pa-5">
          <li>This column takes width of 8 (total screen width is 12).</li>
          <li>
            I have given width md=8 → on medium and larger screens it takes 8 0f
            12 width.
          </li>
          <li>
            For smaller screens it takes full width since cols=12 (you can also
            write sm=12).
          </li>
          <li>
            If you want same width for all screen sizes you can use only cols.
          </li>
          <li>text-left → aligns text to the left.</li>
          <li>border → applies border.</li>
          <li>
            In the below v-row you can see left, center, and right aligned text.
          </li>
          <li>
            All columns are exactly centered in the parent container because of
            align-center justify-center.
          </li>

          <li>
            <b>pa</b> means padding on all sides (medium), and <b>ma</b> means
            margin on all sides (medium). You can use <b>pt</b>, <b>pb</b>,
            <b>pl</b>, <b>pr</b> for padding top, bottom, left, and right
            respectively. The same applies for margin: <b>mt</b>, <b>mb</b>,
            <b>ml</b>, <b>mr</b>. For only the x-axis, use <b>px</b>, and for
            only the y-axis, use <b>py</b>. Similarly, for margin on the x-axis
            use <b>mx</b>, and on the y-axis use <b>my</b>.
          </li>

          <li>
            error, primary, info, etc: These are colors that are defined in
            'colors.ts' file (vue-boilerplate\src\global\colors.ts) to be used
            globally. You can use any of these colours or add new colours by
            yourself as well (bg-error means background red (from colors.ts))
          </li>

          <li>
            'elevation' is used to give this shadow effect to the sheet that you
            can see here. You can use elevation from 0 to 24.
          </li>

          <li>
            style="height: 90vh" means the element's height will be 90% of the
            viewport height (the visible browser window height). <br />👉 vh =
            viewport height unit
          </li>
        </ul>
      </v-col>
    </v-row>

    <v-row class="align-center justify-center ma-2">
      <v-col cols="12" md="4" class="text-left border-error border">
        <h1 class="text-30">Left Text 🎉</h1>
      </v-col>
      <v-col cols="12" md="4" class="text-center border-primary border">
        <h1 class="text-30">Center Text 🎉</h1>
      </v-col>
      <v-col cols="12" md="4" class="text-right border-info border bg-error">
        <h1 class="text-30">Right Text with Background 🎉</h1>
      </v-col>
    </v-row>
  </v-sheet>
</template>
