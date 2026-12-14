import type { Session } from "@src/shared/types/session";
import type { SessionActions } from "@src/shared/types/session-actions";
import { defineStore } from "pinia";
import { useStorage } from "@vueuse/core";

export const useSessionStore = defineStore("session", () => {
  const sessionId = useStorage<Session["sessionId"]>("session-id", null);
  const setSessionId: SessionActions["setSessionId"] = (id) => {
    sessionId.value = id;
  };

  return {
    sessionId,
    setSessionId,
  };
});
