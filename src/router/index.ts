import { createRouter, createWebHistory } from "vue-router";

import Home from "@/views/pages/auth/views/Home.vue";
import Test from "@/views/components/Test.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", redirect: "/home" },
    { path: "/home", name: "home", component: Home },
    { path: "/test", name: "test", component: Test },
  ],
});

export default router;
