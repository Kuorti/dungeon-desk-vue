import { useCombatStore } from "@src/features/combat";
import { useNpcDetails } from "@src/features/add-combatant/model/use-npc-details.ts";
import { computed, ref, watch } from "vue";
import type { PlayerClass } from "@src/shared/types";
import { MAX_AVAILABLE_HP, PLAYER_CLASSES } from "@src/shared/constants";
import { createCombatant } from "@src/features/add-combatant";

const DEFAULT_VALUES = {
  initiative: 1,
  maxHp: 10,
};

export const useCombatantForm = (isOpenFn: () => boolean, onClose: () => void) => {
  const combatStore = useCombatStore();
  const { loadNpcDetails, isNpcDetailsLoading } = useNpcDetails();
  const form = ref({
    type: "player" as "player" | "npc",
    playerClass: undefined as PlayerClass | undefined,
    name: "",
    initiative: DEFAULT_VALUES.initiative,
    maxHp: DEFAULT_VALUES.maxHp,
    currentHp: DEFAULT_VALUES.maxHp,
  });
  const touched = ref({
    name: false,
    initiative: false,
    maxHp: false,
    currentHp: false,
  });
  const resetForm = () => {
    form.value.type = "player";
    form.value.playerClass = PLAYER_CLASSES[0]?.value;
    form.value.name = "";
    form.value.initiative = DEFAULT_VALUES.initiative;
    form.value.maxHp = DEFAULT_VALUES.maxHp;
    form.value.currentHp = DEFAULT_VALUES.maxHp;

    touched.value.name = false;
    touched.value.initiative = false;
    touched.value.maxHp = false;
    touched.value.currentHp = false;
  };

  watch(
    isOpenFn,
    (newVal) => {
      if (newVal) {
        resetForm();
      }
    },
    { immediate: true },
  );

  const errors = computed(() => ({
    name: touched.value.name && form.value.name.trim().length === 0 ? "Name is required" : "",
    initiative:
      touched.value.initiative && Number(form.value.initiative) < DEFAULT_VALUES.initiative
        ? `Initiative must be ${DEFAULT_VALUES.initiative} or greater`
        : "",
    maxHp:
      touched.value.maxHp && (form.value.maxHp <= 0 || form.value.maxHp > MAX_AVAILABLE_HP)
        ? `Max HP must be between 1 and ${MAX_AVAILABLE_HP}`
        : "",
    currentHp: touched.value.currentHp
      ? form.value.currentHp <= 0
        ? "Current HP must be a positive number"
        : form.value.currentHp > form.value.maxHp
          ? "Current HP cannot exceed Max HP"
          : ""
      : "",
  }));

  const isValid = computed(() =>
    Boolean(
      form.value.name.trim().length > 0 &&
      Number(form.value.maxHp) > 0 &&
      Number(form.value.maxHp) <= MAX_AVAILABLE_HP &&
      Number(form.value.currentHp) >= 0 &&
      Number(form.value.currentHp) <= Number(form.value.maxHp) &&
      form.value.initiative &&
      form.value.initiative >= DEFAULT_VALUES.initiative,
    ),
  );

  const handleTypeChange = (newType: "player" | "npc") => {
    form.value.type = newType;
    form.value.initiative = DEFAULT_VALUES.initiative;
  };

  const handleNameChange = (value: string) => {
    form.value.name = value;
    touched.value.name = true;
  };

  const handleInitiativeChange = (value: number) => {
    form.value.initiative = value;
    touched.value.initiative = true;
  };

  const handleClassChange = (value: PlayerClass | undefined) => {
    if (value) {
      form.value.playerClass = value;
    }
  };

  const handleMaxHpChange = (value: number) => {
    form.value.maxHp = value;
    form.value.currentHp = value;
    touched.value.maxHp = true;
  };

  const handleCurrentHpChange = (value: number) => {
    form.value.currentHp = value;
    touched.value.currentHp = true;
  };

  const handleSubmit = () => {
    if (!isValid.value) {
      touched.value.name = true;
      touched.value.initiative = true;
      touched.value.maxHp = true;
      touched.value.currentHp = true;
      return;
    }

    const newCombatant = createCombatant({
      name: form.value.name,
      type: form.value.type,
      maxHp: form.value.maxHp,
      currentHp: form.value.currentHp,
      initiative: form.value.initiative,
      playerClass: form.value.playerClass,
    });

    combatStore.addCombatant(newCombatant);
    onClose();
  };

  const handleNpcSelect = async (npcIndex: string) => {
    const npcStats = await loadNpcDetails(npcIndex);

    if (!npcStats) {
      return;
    }

    handleNameChange(npcStats.name);
    handleMaxHpChange(npcStats.hp);
    form.value.currentHp = Math.min(npcStats.hp, MAX_AVAILABLE_HP);
  };

  return {
    form,
    errors,
    isValid,
    isNpcDetailsLoading,
    actions: {
      handleNameChange,
      handleTypeChange,
      handleInitiativeChange,
      handleMaxHpChange,
      handleClassChange,
      handleCurrentHpChange,
      handleSubmit,
      handleNpcSelect,
    },
  };
};
