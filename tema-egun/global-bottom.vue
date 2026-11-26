<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, total, currentSlideRoute } = useNav()
const pct = computed(() => (total.value > 1 ? ((currentPage.value - 1) / (total.value - 1)) * 100 : 0))
const fm = computed<any>(() => currentSlideRoute.value?.meta?.slide?.frontmatter ?? {})
const hide = computed(() => fm.value.chrome === false)
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <div v-if="!hide" class="egun-chrome">
    <div class="egun-chrome__count t-mono-s">
      <span>EGUN</span>
      <span class="egun-chrome__sec" v-if="fm.sec">{{ fm.sec }}</span>
      <span>{{ pad(currentPage) }} / {{ pad(total) }}</span>
    </div>
    <div class="egun-chrome__bar"><i :style="{ width: pct + '%' }" /></div>
  </div>
</template>

<style scoped>
.egun-chrome { position: absolute; left: 0; right: 0; bottom: 0; z-index: 40; pointer-events: none; }
.egun-chrome__count { position: absolute; right: 24px; bottom: 14px; display: flex; gap: 18px; color: #fff; mix-blend-mode: difference; opacity: .85; }
.egun-chrome__sec { opacity: .7; }
.egun-chrome__bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: rgba(127,127,127,.18); }
.egun-chrome__bar i { display: block; height: 100%; background: var(--r); transition: width .6s cubic-bezier(.7,0,.2,1); }
</style>
