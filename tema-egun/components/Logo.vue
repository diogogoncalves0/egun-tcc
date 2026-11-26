<script setup lang="ts">
import { computed } from 'vue'
/** Arquivos oficiais extraídos do PDF fornecido (egun (2).pdf). Nunca recolorir. */
const props = withDefaults(defineProps<{ v?: 'principal' | 'simbolo'; c?: 'branco' | 'preto'; h?: string }>(), { v: 'principal', c: 'branco', h: '80px' })
const src = computed(() => `${import.meta.env.BASE_URL}assets/marca/${props.v === 'principal' ? 'logo-principal' : 'simbolo'}-${props.c}.png`)
</script>

<template>
  <img :src="src" :alt="v === 'principal' ? 'Logotipo oficial EGUN' : 'Símbolo oficial EGUN'" :style="{ height: h }" class="egun-logo" draggable="false">
</template>

<style scoped>
.egun-logo { display: block; width: auto; user-select: none; }
</style>
