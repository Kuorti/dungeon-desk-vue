import { defineStore } from "pinia";
import { useStorage } from "@vueuse/core";
import type { Combatant } from "@src/entities/combatant/model/combatant.ts";
import {
  applyUnconsciousCondition,
  calculateHealthChange,
  increaseTemporaryHealthScore,
  toggleCondition,
} from "@src/features/combat/model/combat-rules.ts";
import { getSortedCombatants } from "@src/features/combat/model/combat-helpers.ts";
import type { Combat } from "@src/features/combat/types/combat.ts";
import { toRefs } from "vue";

export const useCombatStore = defineStore("combat", () => {
  const state = useStorage<Combat>("combat-store", {
    id: null,
    currentRound: 1,
    currentCombatantId: null,
    combatants: {} as Record<string, Combatant>,
  });

  function setNextTurn() {
    state.value.currentRound += 1;
  }

  function addCombatantTemporaryHealthScore(combatantId: string) {
    const targetCombatant = state.value.combatants[combatantId];

    if (!targetCombatant) {
      return;
    }

    const { healthScore, temporaryHealthScore } = increaseTemporaryHealthScore(targetCombatant);

    targetCombatant.healthScore = healthScore;
    targetCombatant.temporaryHealthScore = temporaryHealthScore;
  }

  function deleteCombatant(combatantId: string) {
    if (combatantId !== state.value.currentCombatantId) {
      delete state.value.combatants[combatantId];
      return;
    }

    const sorted = getSortedCombatants(state.value.combatants);
    const currentIndex = sorted.findIndex((c) => c.id === combatantId);
    let nextCombatantId: string;

    if (sorted.length <= 1) {
      nextCombatantId = "";
      delete state.value.combatants[combatantId];
    } else {
      const nextIndex = currentIndex + 1;
      delete state.value.combatants[combatantId];

      if (nextIndex >= sorted.length) {
        const remainingSorted = getSortedCombatants(state.value.combatants);
        nextCombatantId = remainingSorted[0]?.id || "";
        setNextTurn();
      } else {
        nextCombatantId = sorted[nextIndex] ? sorted[nextIndex].id : sorted[0]!.id;
      }
    }

    state.value.currentCombatantId = nextCombatantId;
  }

  function updateCombatantHealthScore(combatantId: string, delta: number) {
    const targetCombatant = state.value.combatants[combatantId];

    if (!targetCombatant) {
      return;
    }

    const { healthScore, temporaryHealthScore } = calculateHealthChange(targetCombatant, delta);

    let updatedCombatant: Combatant = {
      ...targetCombatant,
      healthScore,
      temporaryHealthScore,
    };

    if (healthScore === 0) {
      if (targetCombatant.isPlayer) {
        updatedCombatant = applyUnconsciousCondition(updatedCombatant);
      } else {
        deleteCombatant(combatantId);
        return;
      }
    }

    state.value.combatants[combatantId] = updatedCombatant;
  }

  function selectNextCombatant() {
    const sorted = getSortedCombatants(state.value.combatants);

    if (sorted.length === 0) {
      return;
    }

    const currentIndex = sorted.findIndex((c) => c.id === state.value.currentCombatantId);
    const nextIndex = currentIndex + 1;

    if (nextIndex >= sorted.length) {
      state.value.currentCombatantId = sorted[0]!.id;
      setNextTurn();
    } else {
      state.value.currentCombatantId = sorted[nextIndex]!.id;
    }
  }

  function toggleCombatantCondition(combatantId: string, conditionId: string) {
    const targetCombatant = state.value.combatants[combatantId];

    if (!targetCombatant) {
      return;
    }

    targetCombatant.conditions = toggleCondition(targetCombatant.conditions, conditionId);
  }

  function addCombatant(newCombatant: Combatant) {
    state.value.combatants[newCombatant.id] = newCombatant;
  }

  function endCombat() {
    state.value.combatants = {};
    state.value.currentRound = 1;
    state.value.currentCombatantId = null;
  }

  return {
    ...toRefs(state.value),
    setNextTurn,
    addCombatantTemporaryHealthScore,
    updateCombatantHealthScore,
    selectNextCombatant,
    toggleCombatantCondition,
    addCombatant,
    deleteCombatant,
    endCombat,
  };
});
