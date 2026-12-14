<script setup lang="ts">
import type { Size } from "@src/shared/ui/types";

interface Props {
  size?: Size;
}

const sizeClassMap: Record<Size, string> = {
  xs: "button--xs",
  s: "button--s",
  m: "button--m",
  l: "button--l",
};

const { size = "m" } = defineProps<Props>();
const emit = defineEmits<{
  click: [];
}>();
</script>
<template>
  <button @click="emit('click')" class="button" :class="sizeClassMap[size]"><slot /></button>
</template>
<style lang="scss" scoped>
@use "@styles/variables" as *;
@use "sass:color";

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: $color-main-text;
  padding: $spacing-s;
  border-radius: $border-radius;
  background: linear-gradient(
    135deg,
    $color-accent-warning 0%,
    color.adjust($color-accent-warning, $lightness: -12%) 100%
  );
  text-wrap: nowrap;

  &:hover {
    background-color: rgb(125 189 203 / 10%);
  }

  &[disabled] {
    pointer-events: none;
    cursor: pointer;
    opacity: 0.5;
  }

  &--xs {
    padding: $spacing-xs;
    min-height: $size-button-xs;
    max-height: $size-button-xs;
  }

  &--s {
    padding: $spacing-s;
    font-size: $size-content-s;
    min-width: $size-button-s;
    max-width: $size-button-s;
    min-height: $size-button-s;
    max-height: $size-button-s;
  }

  &--m {
    padding: $spacing-s;
    font-size: $size-content-m;
  }

  &--l {
    min-width: 340px;
    padding: $spacing-l;
    font-size: $size-content-l;
  }
}
</style>
