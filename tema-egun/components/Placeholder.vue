<script setup lang="ts">
withDefaults(defineProps<{ label: string; note?: string }>(), { note: 'Inserir arquivo oficial' })
</script>

<template>
  <div class="egun-ph hatch">
    <div class="t-mono-s red-t">[ Espaço reservado ]</div>
    <div class="egun-ph__label">{{ label }}</div>
    <div class="t-mono-s">{{ note }}</div>
  </div>
</template>

<style scoped>
.egun-ph { width: 100%; height: 100%; border: 1.5px dashed currentColor; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; padding: 16px; opacity: .9; }
.egun-ph__label { font-weight: 800; font-style: italic; text-transform: uppercase; font-size: 22px; letter-spacing: -.02em; }
</style>
