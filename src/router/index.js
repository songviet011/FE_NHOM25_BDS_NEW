import { createRouter, createWebHistory } from "vue-router";
import Dashboard from '../pages/admin/dashboard.vue';
import AdminLayout from "../layout/AdminLayout.vue";


const routes = [
  {
    path: "/admin",
    component: AdminLayout,
    children: [
      {
        path: "dashboard",
        component: Dashboard,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;