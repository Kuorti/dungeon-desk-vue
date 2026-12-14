import type { Combatant } from "@src/entities/combatant/model/combatant.ts";

export const getSortedCombatants = (combatants: Record<string, Combatant>): Combatant[] => {
  return Object.values(combatants).sort((a, b) => {
    if (b.initiative !== a.initiative) {
      return b.initiative - a.initiative;
    }
    return a.name.localeCompare(b.name);
  });
};
