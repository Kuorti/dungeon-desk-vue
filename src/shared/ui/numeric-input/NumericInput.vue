<script setup lang="ts">
interface NumericInputProps {
  placeholder?: string;
  min?: number;
  max?: number;
}
const props = withDefaults(defineProps<NumericInputProps>(), {
  placeholder: "",
  min: 0,
  max: Number.MAX_SAFE_INTEGER,
});
const modelValue = defineModel<number>({ required: true });

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const onlyDigits = target.value.replace(/\D/g, "");

  if (onlyDigits === "") {
    modelValue.value = props.min;
    target.value = String(props.min);
    return;
  }

  const num = parseInt(onlyDigits, 10);

  if (num < props.min || num > props.max) {
    target.value = String(modelValue.value);
    return;
  }

  modelValue.value = num;
  target.value = String(num);
}
</script>

<template>
  <input
    type="text"
    inputMode="numeric"
    :value="modelValue"
    :placeholder="props.placeholder"
    @input="handleChange"
  />
</template>
