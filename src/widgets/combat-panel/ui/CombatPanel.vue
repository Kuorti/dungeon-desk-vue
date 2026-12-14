<script setup lang="ts">
import UiButton from "@src/shared/ui/button/UiButton.vue";
import { computed, ref } from "vue";
import { generateCombatLoot } from "@src/features/combat/model/loot-generator.ts";
import { useCombatStore } from "@src/features/combat/store/combat.store.ts";
import type { LootResult } from "@src/features/combat/types/loot-result.ts";
import { getSortedCombatants } from "@src/features/combat/model/combat-helpers.ts";
import CombatantRow from "@src/entities/combatant/ui/combatant-row/CombatantRow.vue";

const isCombatantsModalOpen = ref(false);
const isLootModalOpen = ref(false);
const combatStore = useCombatStore();
const generatedLoot = ref<LootResult | null>(null);
const sortedCombatants = computed(() => getSortedCombatants(combatStore.combatants));

function handleOpenCombatantsModal() {
  isCombatantsModalOpen.value = true;
}

function handleSelectNextCombatant() {
  combatStore.selectNextCombatant();
}

function handleEndCombat() {
  generatedLoot.value = generateCombatLoot(combatStore.combatants);
  isLootModalOpen.value = true;
  combatStore.endCombat();
}
</script>

<template>
  <div class="wrapper" :class="{ blurred: isCombatantsModalOpen || isLootModalOpen }">
    <div class="top-row">
      <span>Round: {{ combatStore.currentRound }}</span>
      <UiButton @click="handleEndCombat" :size="'xs'"> End Combat </UiButton>
    </div>
    <div class="combatants-list">
      <CombatantRow
        v-for="combatant in sortedCombatants"
        :key="combatant.id"
        :isActive="combatStore.currentCombatantId === combatant.id"
        :combatant="combatant"
        class="row"
      >
        <!--      deleteButtonSlot={-->
        <!--      <DeleteCombatantButton-->
        <!--        combatantId={combatant.id}-->
        <!--        className={styles.deleteCombatantButton}-->
        <!--      />-->
        <!--      }-->
        <!--      hpChangerSlot={<HitPointsChanger combatant={combatant} />}-->
        <!--      conditionsGridSlot={-->
        <!--      <CombatantConditionsGrid-->
        <!--        className={styles.conditions}-->
        <!--        combatantId={combatant.id}-->
        <!--        activeConditionIds={combatant.conditions.map((condition) => condition.id)}-->
        <!--      />-->
      </CombatantRow>
    </div>
    <div class="bottom-buttons">
      <UiButton @click="handleOpenCombatantsModal" :size="'m'"> Add combatant </UiButton>
      <UiButton @click="handleSelectNextCombatant" :size="'m'" disabled="{isCombatImpossibleToRun}">
        Next turn
      </UiButton>
    </div>
  </div>
  <!--  <AddCombatantModal-->
  <!--    isOpen={isCombatantsModalOpen}-->
  <!--    onClose={() => setIsCombatantsModalOpen(false)}-->
  <!--  ></AddCombatantModal>-->
  <!--  <LootModal-->
  <!--    isOpen={isLootModalOpen}-->
  <!--    onClose={() => setIsLootModalOpen(false)}-->
  <!--  loot={generatedLoot}-->
  <!--  />-->
</template>
<style lang="scss" scoped>
@use "@styles/variables" as *;

.wrapper {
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
}

.blurred {
  filter: blur(4px);
}
</style>
