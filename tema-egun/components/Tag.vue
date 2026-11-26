<script setup lang="ts">
import { computed } from 'vue'
/**
 * Marca o estatuto epistemológico de cada conteúdo:
 * verificado · hipotese · proposta · validar · original
 */
const props = withDefaults(defineProps<{ t?: 'verificado' | 'hipotese' | 'proposta' | 'validar' | 'original'; label?: string }>(), { t: 'verificado' })
const map = {
  verificado: 'Dado verificado',
  hipotese: 'Hipótese estratégica',
  proposta: 'Proposta criativa',
  validar: 'A validar',
  original: 'Do material original',
}
const text = computed(() => props.label ?? map[props.t])
</script>

<template>
  <span class="egun-tag t-mono-s" :class="`is-${t}`"><i />{{ text }}</span>
</template>

<style scoped>
.egun-tag { display: inline-flex; align-items: center; gap: 7px; padding: 4px 9px 3px; border: 1px solid currentColor; white-space: nowrap; line-height: 1.2; vertical-align: middle; }
.egun-tag i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; display: inline-block; }
.is-verificado i { border-radius: 0; }
.is-hipotese { border-style: dashed; }
.is-hipotese i { background: transparent; border: 1px solid currentColor; }
.is-proposta { background: var(--r); border-color: var(--r); color: var(--k); }
.is-validar { color: var(--r); border-color: var(--r); }
.is-validar i { animation: blink 1.4s steps(2) infinite; }
.is-original { background: var(--paper); color: var(--k); border-color: var(--paper); }
@keyframes blink { 50% { opacity: 0; } }
</style>
