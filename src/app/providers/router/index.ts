import { createRouter, createWebHashHistory } from "vue-router";
import WelcomePage from "@src/pages/welcome-page/WelcomePage.vue";
import { routes } from "@src/shared/routes/routes.ts";
import { welcomePageAccessGuard } from "@src/pages/welcome-page/model/guards/welcome-page-access.guard.ts";
import { mainPageAccessGuard } from "@src/pages/main-page/model/guards/main-page-access.guard.ts";
import MainPage from "@src/pages/main-page/MainPage.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: `/`,
      redirect: `/${routes.main}`,
    },
    {
      path: `/${routes.welcome}`,
      name: routes.welcome,
      component: WelcomePage,
      beforeEnter: [welcomePageAccessGuard],
    },
    {
      path: `/${routes.main}`,
      name: routes.main,
      component: MainPage,
      beforeEnter: [mainPageAccessGuard],
    },
  ],
});

export default router;
