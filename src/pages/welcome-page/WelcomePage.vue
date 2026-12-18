<script setup lang="ts">
import { useSessionStore } from "@src/features/session/store/session-store.ts";
import { routes } from "@src/shared/routes/routes.ts";
import { useRouter } from "vue-router";
import UiButton from "@src/shared/ui/button";

const sessionStore = useSessionStore();
const router = useRouter();

const handleStartSession = () => {
  sessionStore.setSessionId(crypto.randomUUID());
  router.push({ name: routes.main });
};
</script>

<template>
  <main class="welcome-page-wrapper">
    <h2 class="header">Dungeon Desk</h2>
    <p class="description">Run the fight. Track the chaos. Roll the dice. Stay in control.</p>
    <UiButton size="l" @click="handleStartSession" class="button"> Begin </UiButton>
  </main>
</template>

<style scoped lang="scss">
@use "@styles/variables" as *;

.welcome-page-wrapper {
  display: flex;
  flex-direction: column;
  gap: $spacing-l;
  padding: $spacing-xl;

  .header,
  .description {
    text-align: center;
  }

  .button {
    align-self: center;
    margin-top: $spacing-xl;
  }
}
</style>
