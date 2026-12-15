<script setup lang="ts">
const props = defineProps<{ modelValue: string }>();
const emit = defineEmits(['update:modelValue']);
function updateValue(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value || '');
}
</script>

<template>
  <input
    type="text"
    :value="modelValue"
    @input="updateValue"
  />
</template>
