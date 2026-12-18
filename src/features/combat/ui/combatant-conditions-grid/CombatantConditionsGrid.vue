<script setup lang="ts">
import { useCombatStore } from "@src/features/combat";
import { CONDITIONS } from "@src/shared/constants";

const props = defineProps<{
  combatantId: string;
  activeConditionIds: string[];
}>();
const combatStore = useCombatStore();
</script>

<template>
  <div class="combatant-conditions-grid-wrapper">
    <button
      v-for="item of CONDITIONS"
      :key="item.id"
      class="button"
      :class="{ active: props.activeConditionIds.includes(item.id) }"
      @click="combatStore.toggleCombatantCondition(props.combatantId, item.id)"
    >
      {{ item.icon }}
    </button>
  </div>
</template>

<style scoped lang="scss">
@use "@styles/variables" as *;

.combatant-conditions-grid-wrapper {
  display: flex;
  flex-wrap: wrap;
  max-width: 270px;
  justify-content: center;
  gap: $spacing-xs;
  align-items: center;

  .button {
    cursor: pointer;
    display: inline-block;
    width: $size-clickable-element-xs;
    height: $size-clickable-element-xs;
    border: 1px solid $color-border-simple;
    background: transparent;

    &.active {
      background: $color-border-simple;
    }
  }
}
</style>
