<script setup lang="ts">
import type { ModalProps } from "@src/shared/ui/modal";
import { useTemplateRef, watchEffect } from "vue";

const props = defineProps<ModalProps>();
const emit = defineEmits<{ close: [] }>();
const dialogRef = useTemplateRef("dialog");

function handleOverlayClick(event: MouseEvent) {
  if (event.target === dialogRef.value) {
    emit("close");
  }
}

watchEffect(() => {
  const dialog = dialogRef.value;

  if (!dialog) {
    return;
  }

  if (props.isOpen) {
    if (!dialog.open) {
      dialog.showModal();
    }
  } else {
    dialog.close();
  }
});
</script>

<template>
  <dialog ref="dialog" class="wrapper" @close="emit('close')" @click="handleOverlayClick">
    <div class="container">
      <div class="header">
        <h2 v-if="props.title" class="title">{{ props.title }}</h2>
      </div>

      <div v-if="$slots.default" class="content">
        <slot></slot>
      </div>
      <div v-if="$slots.footer" class="footer">
        <slot name="footer"></slot>
      </div>
    </div>
  </dialog>
</template>

<style lang="scss" scoped>
@use "@styles/variables" as *;

.wrapper {
  border: none;
  border-radius: 8px;
  padding: 0;
  background: $color-background-modal;
  color: $color-main-text;
  max-width: 500px;
  width: 100%;
}

.container {
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #333;
}

.title {
  margin: 0;
  font-size: 1.25rem;
}

.content {
  padding: 20px;
  overflow-y: auto;
  max-height: 70vh;
}

.footer {
  padding: 16px;
  border-top: 1px solid #333;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
