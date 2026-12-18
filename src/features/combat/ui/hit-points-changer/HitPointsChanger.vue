<script setup lang="ts">
import UiButton from "@src/shared/ui/button";
import { useCombatStore } from "@src/features/combat";
import type { Combatant } from "@src/entities/combatant";

const props = defineProps<{ combatant: Combatant }>();
const combatStore = useCombatStore();
const handleHealthScoreChange = (delta: number) => {
  combatStore.updateCombatantHealthScore(props.combatant.id, delta);
};
const handleAddCombatantTemporaryHealthScore = () => {
  combatStore.addCombatantTemporaryHealthScore(props.combatant.id);
};
</script>

<template>
  <div class="hit-points-changer-wrapper">
    <div class="row">
      <span class="label">Hit points</span>
      <UiButton size="xs" @click="handleAddCombatantTemporaryHealthScore"> Add temporary </UiButton>
    </div>
    <div class="row">
      <UiButton size="s" @click="handleHealthScoreChange(-1)"> - </UiButton>
      <span>
        {{ combatant.healthScore }}
        <template v-if="combatant.temporaryHealthScore !== 0">
          &nbsp;(+{{ combatant.temporaryHealthScore }})
        </template>
        &nbsp;/ {{ combatant.maxHealthScore }}
      </span>
      <UiButton size="s" @click="handleHealthScoreChange(+1)"> + </UiButton>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@styles/variables" as *;

.hit-points-changer-wrapper {
  display: flex;
  flex-direction: column;
  gap: $spacing-s;
  min-width: 265px;
  max-width: 265px;

  .row {
    display: flex;
    justify-content: space-between;
    gap: $spacing-m;
    align-items: center;
  }

  .label {
    font-size: $size-content-s;
  }
}
</style>
