<script setup lang="ts">
withDefaults(defineProps<{ opacity?: number; animate?: boolean }>(), { opacity: 0.16, animate: true })
const svg = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.4 -.2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`
</script>

<template>
  <div class="egun-grain" aria-hidden="true">
    <div class="egun-grain__layer" :class="{ anim: animate }" :style="{ backgroundImage: svg, opacity }" />
  </div>
</template>

<style scoped>
.egun-grain { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 30; }
.egun-grain__layer { position: absolute; inset: -20%; mix-blend-mode: overlay; background-size: 240px 240px; }
.egun-grain__layer.anim { animation: egun-grain 1.2s steps(5) infinite; }
@media (prefers-reduced-motion: reduce) { .egun-grain__layer.anim { animation: none; } }
</style>
