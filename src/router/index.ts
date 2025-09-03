import { createRouter, createWebHistory } from "vue-router";

import Login from "@/views/pages/auth/views/Login.vue";
import Home from "@/views/components/Home.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", redirect: "/login" },
    { path: "/login", name: "login", component: Login },
    { path: "/home", name: "home", component: Home },
  ],
});

export default router;
