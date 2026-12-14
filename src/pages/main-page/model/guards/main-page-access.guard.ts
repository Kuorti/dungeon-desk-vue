import type { NavigationGuard } from "vue-router";
import { routes } from "@src/shared/routes/routes.ts";
import { useSessionStore } from "@src/features/session/store/session-store.ts";

export const mainPageAccessGuard: NavigationGuard = () => {
  const sessionStore = useSessionStore();

  if (sessionStore.sessionId === null) {
    return { name: routes.welcome };
  }

  return true;
};
