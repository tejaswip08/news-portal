import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/landing-page",
    name: "LandingPage",
    component: () => import("@/views/MainPages/LandingPage.vue"),
    children: [
      {
        path: "/home-page",
        name: "Home",
        component: () => import("@/views/ChildPages/HomePage.vue"),
      },
      {
        path: "/about-us",
        name: "About Us",
        component: () => import("@/views/ChildPages/AboutUs.vue"),
      },
      {
        path: "/contact-us",
        name: "Contact Us",
        component: () => import("@/views/ChildPages/ContactUs.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
