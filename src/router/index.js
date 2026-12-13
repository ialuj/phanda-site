import { createRouter, createWebHistory } from "vue-router";

import MainLayout from "@/layouts/MainLayout.vue";
import AboutPage from "@/views/AboutPage.vue";
import PrivacyPage from "@/views/PrivacyPage.vue";
import TermsPage from "@/views/TermsPage.vue";
import FaqPage from "@/views/FaqPage.vue";
import PortfolioPage from "@/views/PortfolioPage.vue";
import NotFound from "@/views/NotFound.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      // A homepage é o MainLayout em si (com secções âncora)
      { path: "", name: "home", component: { template: "<span></span>" } },
    ],
  },
  {
    path: "/sobre",
    name: "about",
    component: AboutPage,
  },
  {
    path: "/portfolio",
    name: "portfolio",
    component: PortfolioPage,
  },
  {
    path: "/faq",
    name: "faq",
    component: FaqPage,
  },
  {
    path: "/privacidade",
    name: "privacy",
    component: PrivacyPage,
  },
  {
    path: "/termos",
    name: "terms",
    component: TermsPage,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

export default router;
