<script setup lang="ts">
import type { Combatant } from "@src/entities/combatant";
import BarbarianIcon from "@src/shared/assets/icons/classes/barbarian.svg";
import BardIcon from "@src/shared/assets/icons/classes/bard.svg";
import ClericIcon from "@src/shared/assets/icons/classes/cleric.svg";
import DruidIcon from "@src/shared/assets/icons/classes/druid.svg";
import FighterIcon from "@src/shared/assets/icons/classes/fighter.svg";
import MonkIcon from "@src/shared/assets/icons/classes/monk.svg";
import PaladinIcon from "@src/shared/assets/icons/classes/paladin.svg";
import RangerIcon from "@src/shared/assets/icons/classes/ranger.svg";
import RogueIcon from "@src/shared/assets/icons/classes/rogue.svg";
import SorcererIcon from "@src/shared/assets/icons/classes/sorcerer.svg";
import WarlockIcon from "@src/shared/assets/icons/classes/warlock.svg";
import WizardIcon from "@src/shared/assets/icons/classes/wizard.svg";
import type { PlayerClass } from "@src/shared/types";
import { type Component, computed } from "vue";

const CLASS_ICONS: Record<PlayerClass, Component> = {
  barbarian: BarbarianIcon,
  bard: BardIcon,
  cleric: ClericIcon,
  druid: DruidIcon,
  fighter: FighterIcon,
  monk: MonkIcon,
  paladin: PaladinIcon,
  ranger: RangerIcon,
  rogue: RogueIcon,
  sorcerer: SorcererIcon,
  warlock: WarlockIcon,
  wizard: WizardIcon,
};

const props = defineProps<{
  combatant: Combatant;
}>();
const iconComponent = computed(() =>
  props.combatant.playerClass ? CLASS_ICONS[props.combatant.playerClass] : null,
);
</script>

<template>
  <span v-if="props.combatant.isPlayer && iconComponent" class="logo">
    <component :is="iconComponent" class="icon" />
  </span>
</template>

<style scoped lang="scss">
@use "@styles/variables" as *;

.logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: $size-block-s;
  height: $size-block-s;
  border: 1px solid $color-border-simple;
  padding: $spacing-s;
  box-sizing: border-box;

  .icon {
    width: 100%;
    height: 100%;
    fill: $color-main-text;
  }
}
</style>
