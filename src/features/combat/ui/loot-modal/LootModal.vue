<script setup lang="ts">
import UiModal from "@src/shared/ui/modal";
import { computed } from "vue";
import type { LootResult } from "@src/features/combat";

interface LootModalProps {
  isOpened: boolean;
  loot: LootResult | null;
}

const props = defineProps<LootModalProps>();
const emits = defineEmits<{ close: [] }>();
const items = computed(() => props.loot?.items || []);
</script>

<template>
  <UiModal :isOpen="isOpened" @close="emits('close')" title="⚔️ Combat Ended!">
    <div class="content">
      <div>
        <h3>Gold:</h3>
        <span class="icon">🪙</span>
        <span v-if="loot?.gold">{{ loot.gold }} GP found!</span>
        <span v-else>No GP found!</span>
      </div>
      <div>
        <h3>Items:</h3>
        <p v-if="items.length === 0" class="empty">No items gained</p>
        <ul v-else>
          <li v-for="item of items" :key="item">✨ {{ item }}</li>
        </ul>
      </div>
    </div>
  </UiModal>
</template>

<style scoped lang="scss">
@use "@styles/variables" as *;

.content {
  display: flex;
  flex-direction: column;
  gap: $spacing-m;
}
</style>
