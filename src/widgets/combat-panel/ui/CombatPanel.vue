<script setup lang="ts">
import UiButton from "@src/shared/ui/button";
import { computed, ref } from "vue";
import { generateCombatLoot } from "@src/features/combat/model/loot-generator.ts";
import { HitPointsChanger, LootModal, useCombatStore } from "@src/features/combat";
import type { LootResult } from "@src/features/combat/types/loot-result.ts";
import { getSortedCombatants } from "@src/features/combat/model/combat-helpers.ts";
import CombatantRow from "@src/entities/combatant/ui/combatant-row/CombatantRow.vue";
import AddCombatantModal from "@src/features/add-combatant/ui/add-combatant-modal/AddCombatantModal.vue";
import CombatantConditionsGrid from "@src/features/combat/ui/combatant-conditions-grid/CombatantConditionsGrid.vue";

const isCombatantsModalOpened = ref(false);
const isLootModalOpened = ref(false);
const combatStore = useCombatStore();
const generatedLoot = ref<LootResult | null>(null);
const sortedCombatants = computed(() => getSortedCombatants(combatStore.combatants));
const isCombatImpossibleToRun = computed(() => Object.keys(combatStore.combatants).length < 2);

function handleOpenCombatantsModal() {
  isCombatantsModalOpened.value = true;
}

function handleSelectNextCombatant() {
  combatStore.selectNextCombatant();
}

function handleEndCombat() {
  generatedLoot.value = generateCombatLoot(combatStore.combatants);
  isLootModalOpened.value = true;
  combatStore.endCombat();
}

function handleDeleteCombatant(combatantId: string) {
  combatStore.deleteCombatant(combatantId);
}
</script>

<template>
  <div
    class="combat-panel-wrapper"
    :class="{ blurred: isCombatantsModalOpened || isLootModalOpened }"
  >
    <div class="top-row">
      <span>Round: {{ combatStore.currentRound }}</span>
      <UiButton @click="handleEndCombat" size="xs"> End Combat </UiButton>
    </div>
    <div class="combatants-list">
      <CombatantRow
        v-for="combatant in sortedCombatants"
        :key="combatant.id"
        :isActive="combatStore.currentCombatantId === combatant.id"
        :combatant="combatant"
        class="row"
      >
        <template #deleteButtonSlot>
          <UiButton class="delete-combatant-button" @click="handleDeleteCombatant(combatant.id)">
            ✖
          </UiButton>
        </template>
        <template #hpChangerSlot>
          <HitPointsChanger :combatant="combatant" />
        </template>
        <template #conditionsGridSlot>
          <CombatantConditionsGrid
            class="conditions"
            :combatantId="combatant.id"
            :activeConditionIds="combatant.conditions.map((condition) => condition.id)"
          />
        </template>
      </CombatantRow>
    </div>
    <div class="bottom-buttons">
      <UiButton @click="handleOpenCombatantsModal" :size="'m'"> Add combatant </UiButton>
      <UiButton @click="handleSelectNextCombatant" :size="'m'" :disabled="isCombatImpossibleToRun">
        Next turn
      </UiButton>
    </div>
  </div>
  <AddCombatantModal
    :isOpen="isCombatantsModalOpened"
    @close="isCombatantsModalOpened = false"
  ></AddCombatantModal>
  <LootModal
    :isOpened="isLootModalOpened"
    :loot="generatedLoot"
    @close="isLootModalOpened = false"
  />
</template>
<style lang="scss" scoped>
@use "@styles/variables" as *;

.combat-panel-wrapper {
  min-height: calc(100vh - 96px);
  max-height: calc(100vh - 96px);
  display: inline-flex;
  flex-direction: column;
  border-radius: $border-radius;
  background-color: rgb(10 15 15 / 75%);
  backdrop-filter: blur(8px);
  box-shadow: 0 20px 50px rgb(0 0 0 / 90%);
  padding: $spacing-m;
  gap: $spacing-m;
  position: relative;
}

.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.combatants-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-m;
  max-height: calc(100vh - 207px);
  overflow: hidden auto;
  margin-right: calc($spacing-m * -1);
  padding: $spacing-m $spacing-m $spacing-m $spacing-s;
}

.row {
  position: relative;

  &:hover {
    .delete-combatant-button {
      opacity: 1;
    }
  }
}

.bottom-buttons {
  display: flex;
  align-self: flex-end;
  position: relative;
  top: -8px;
  left: -7px;
  gap: $spacing-s;
  margin-top: auto;
}

.delete-combatant-button {
  position: absolute;
  top: -15px;
  right: -15px;
  opacity: 0;
  transition: opacity 0.4s;
  border-radius: 20px;
  width: 30px;
  height: 30px;
  color: $color-main-text-dark;
  font-size: $size-button-xs;
  border: 1px solid $color-border-warning;
  background: $color-border-warning;
  min-width: 30px;
  max-width: 30px;
  min-height: 30px;
  max-height: 30px;
  line-height: 30px;
  padding: 0;
  cursor: pointer;

  &:hover {
    background: $color-border-warning;
  }
}

.blurred {
  filter: blur(4px);
}
</style>
