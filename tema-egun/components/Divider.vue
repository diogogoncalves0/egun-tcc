<script setup lang="ts">
/** Abertura de capítulo: número monumental + título + símbolo mutante de fundo. */
withDefaults(defineProps<{ n: string; title: string; sub?: string; mode?: string; invert?: boolean }>(), { mode: 'corte', invert: false })
</script>

<template>
  <div class="div full" :class="invert ? 'bg-r' : 'bg-k'">
    <div class="div__sym">
      <MutantSymbol :mode="mode as any" :fill="invert ? 'k' : 'w'" bg="none" />
    </div>
    <div class="div__num t-display t-tight">{{ n }}</div>
    <div class="div__txt">
      <div class="t-mono" :class="invert ? '' : 'red-t'">Capítulo {{ n }}</div>
      <h1 class="t-display t-l rise rise-1">{{ title }}</h1>
      <p v-if="sub" class="t-body rise rise-2" style="max-width: 460px; margin-top: 18px; opacity: .8">{{ sub }}</p>
    </div>
    <Grain :opacity="0.12" />
  </div>
</template>

<style scoped>
.div__sym { position: absolute; right: -4%; top: 0; bottom: 0; width: 58%; opacity: .14; }
.bg-r .div__sym { opacity: .22; }
.div__num { position: absolute; left: 52px; bottom: -64px; font-size: 420px; color: transparent; -webkit-text-stroke: 2px currentColor; opacity: .9; }
.bg-r .div__num { -webkit-text-stroke-color: var(--k); }
.bg-k .div__num { -webkit-text-stroke-color: var(--w); }
.div__txt { position: absolute; left: 64px; top: 64px; max-width: 760px; }
.div__txt h1 { margin-top: 18px; }
</style>
