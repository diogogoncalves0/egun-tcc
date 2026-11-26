<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  src: string
  pos?: string
  alt?: string
  credit?: string
  mono?: boolean
  dim?: number
  zoom?: boolean
  torn?: '' | 'b' | 'l' | 'r'
}>(), { pos: 'center', alt: '', mono: true, dim: 0, zoom: false, torn: '' })

const url = computed(() => props.src.startsWith('http') ? props.src : `${import.meta.env.BASE_URL}assets/${props.src}`)
</script>

<template>
  <figure class="egun-photo" :class="torn ? `torn-${torn}` : ''">
    <img :src="url" :alt="alt" class="img-cover" :class="[{ 'mono-img': mono, 'zoom-out': zoom }]" :style="{ objectPosition: pos }" draggable="false">
    <div v-if="dim" class="egun-photo__dim" :style="{ opacity: dim }" />
    <figcaption v-if="credit" class="egun-photo__credit t-mono-s">{{ credit }}</figcaption>
    <slot />
  </figure>
</template>

<style scoped>
.egun-photo { position: relative; margin: 0; overflow: hidden; width: 100%; height: 100%; background: #111; }
.egun-photo__dim { position: absolute; inset: 0; background: #000; pointer-events: none; }
.egun-photo__credit { position: absolute; right: 10px; bottom: 8px; color: rgba(242,240,235,.72); background: rgba(10,10,10,.55); padding: 2px 6px; max-width: 80%; }
</style>
