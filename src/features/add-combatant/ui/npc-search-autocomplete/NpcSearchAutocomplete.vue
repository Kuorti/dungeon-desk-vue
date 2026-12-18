<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { onClickOutside, refDebounced } from "@vueuse/core";
import { useNpcSearch } from "@src/features/add-combatant";
import { DEFAULT_DEBOUNCE_DELAY } from "@src/shared/constants";

const emits = defineEmits<{
  selectNpc: [index: string];
}>();
const modelValue = defineModel<string>({ required: true });
const containerRef = useTemplateRef<HTMLDivElement>("container");
const isOpen = ref(false);
const debouncedSearch = refDebounced(modelValue, DEFAULT_DEBOUNCE_DELAY);
const { filteredNpcs, isLoading } = useNpcSearch(debouncedSearch);
const isExactMatch = computed(() => {
  return (
    filteredNpcs.value.length === 1 &&
    filteredNpcs?.value?.[0]?.name.toLowerCase() === modelValue.value.toLowerCase()
  );
});
onClickOutside(containerRef, () => {
  isOpen.value = false;
});

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  modelValue.value = target.value;

  if (!isOpen.value) {
    isOpen.value = true;
  }
}

function handleFocus() {
  if (!isExactMatch.value && !isOpen.value) {
    isOpen.value = true;
  }
}

function handleSelect(npcIndex: string) {
  emits("selectNpc", npcIndex);
  isOpen.value = false;
}
</script>

<template>
  <div ref="container">
    <div v-if="isLoading" class="loader">Loading...</div>
    <template v-else>
      <input
        type="text"
        :value="modelValue"
        placeholder="Type NPC name..."
        :disabled="isLoading"
        @input="handleInput"
        @focus="handleFocus"
      />

      <ul v-if="isOpen && filteredNpcs.length > 0 && !isExactMatch" class="dropdown">
        <li
          v-for="npc of filteredNpcs"
          class="dropdown-element"
          :key="npc.index"
          @mousedown.prevent="handleSelect(npc.index)"
        >
          {{ npc.name }}
        </li>
      </ul>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use "@styles/variables" as *;

.dropdown {
  position: absolute;
  background: $color-background-modal;
  border-radius: $border-radius;
  border: 1px solid $color-element-active;
  max-height: 300px;
  overflow: auto;
  padding: $spacing-s;

  .dropdown-element {
    cursor: pointer;
    transition: color 0.4s;
    text-wrap: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
      color: $color-main-selected;
    }
  }
}
</style>
