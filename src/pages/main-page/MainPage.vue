<script setup lang="ts">
import CombatPanel from "@src/widgets/combat-panel/ui/CombatPanel.vue";
</script>

<template>
  <main class="main-page-wrapper">
    <CombatPanel></CombatPanel>
  </main>
</template>

<style lang="scss" scoped>
@use "@styles/variables" as *;

.main-page-wrapper {
  display: flex;
  flex-direction: column;
  gap: $spacing-l;
  padding: $spacing-l;
}
</style>
