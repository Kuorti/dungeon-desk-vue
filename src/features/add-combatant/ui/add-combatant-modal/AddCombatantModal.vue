<script setup lang="ts">
import UiModal from "@src/shared/ui/modal";
import UiButton from "@src/shared/ui/button";
import { useCombatantForm } from "../../model/use-combatant-form.ts";
import { MAX_AVAILABLE_HP, PLAYER_CLASSES } from "@src/shared/constants";
import NpcSearchAutocomplete from "@src/features/add-combatant/ui/npc-search-autocomplete/NpcSearchAutocomplete.vue";
import NumericInput from "@src/shared/ui/numeric-input/NumericInput.vue";

interface AddCombatantModalProps {
  isOpen: boolean;
}

const props = defineProps<AddCombatantModalProps>();
const emits = defineEmits<{ close: [] }>();
const { isValid, actions, form, errors } = useCombatantForm(
  () => props.isOpen,
  () => emits("close"),
);
</script>

<template>
  <UiModal
    :is-open="isOpen"
    @close="emits('close')"
    title="Add combatant"
    class="add-combatant-modal-wrapper"
  >
    <template #footer>
      <UiButton type="submit" form="add-combatant-form" :disabled="!isValid"> Add </UiButton>
    </template>
    <form id="add-combatant-form" class="form" @submit.prevent="actions.handleSubmit">
      <div class="control">
        <label>
          Type:
          <select v-model="form.type" @change="actions.handleTypeChange(form.type)">
            <option value="player">Player</option>
            <option value="npc">NPC</option>
          </select>
        </label>
      </div>

      <div v-if="form.type === 'npc'" class="control">
        <label>
          Name:
          <NpcSearchAutocomplete
            v-model="form.name"
            @select-npc="actions.handleNpcSelect"
            @update:model-value="actions.handleNameChange"
          />
        </label>
      </div>

      <template v-if="form.type === 'player'">
        <div class="control">
          <label>
            Name:
            <input
              type="text"
              v-model="form.name"
              @change="actions.handleNameChange(form.name)"
              placeholder="Enter name..."
            />
          </label>
          <div v-if="errors.name" class="error">
            {{ errors.name }}
          </div>
        </div>
        <div class="control">
          <label>
            Class:
            <select
              v-model="form.playerClass"
              @change="actions.handleClassChange(form.playerClass)"
            >
              <option
                v-for="playerClass in PLAYER_CLASSES"
                :key="playerClass.value"
                :value="playerClass.value"
              >
                {{ playerClass.label }}
              </option>
            </select>
          </label>
        </div>
      </template>

      <div class="control">
        <label>
          Initiative:
          <NumericInput
            :placeholder="'Enter initiative...'"
            :min="1"
            v-model="form.initiative"
            @update:model-value="actions.handleInitiativeChange"
          />
        </label>
        <div v-if="errors.initiative" class="error">{{ errors.initiative }}</div>
      </div>

      <div class="control">
        <label>
          Max HP:
          <NumericInput
            :placeholder="'Enter max HP...'"
            :min="1"
            :max="MAX_AVAILABLE_HP"
            v-model="form.maxHp"
            @update:model-value="actions.handleMaxHpChange"
          />
        </label>
        <div v-if="errors.maxHp" class="styles.error">
          {{ errors.maxHp }}
        </div>
      </div>

      <div class="control">
        <label>
          Current HP:
          <NumericInput
            :placeholder="'Enter current HP...'"
            :min="1"
            :max="MAX_AVAILABLE_HP"
            v-model="form.currentHp"
            @update:model-value="actions.handleCurrentHpChange"
          />
        </label>
        <div v-if="errors.currentHp" class="styles.error">
          {{ errors.currentHp }}
        </div>
      </div>
    </form>
  </UiModal>
</template>

<style lang="scss" scoped>
@use "@styles/variables" as *;

.add-combatant-modal-wrapper {
  min-width: 570px;
  max-width: 570px;
}

.form,
.control label {
  display: flex;
}

.form {
  flex-direction: column;
  gap: $spacing-m;
}

.control {
  label {
    gap: $spacing-s;
    justify-content: space-between;
  }

  select,
  input,
  :deep(input) {
    box-sizing: border-box;
    min-width: 250px;
    max-width: 250px;
  }

  .error {
    font-size: $size-content-s;
    color: $color-element-active;
  }
}
</style>
