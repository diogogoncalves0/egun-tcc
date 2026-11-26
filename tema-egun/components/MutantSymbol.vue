<script setup lang="ts">
/**
 * Sistema mutante da EGUN aplicado ao SÍMBOLO OFICIAL (arquivo do PDF).
 * A forma nunca é redesenhada: as mutações são operações de enquadramento,
 * repetição, escala, vazado, sobreposição e gravação (meio-tom) sobre o
 * arquivo original — sempre monocromáticas, conforme o manual.
 */
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

type Mode = 'base' | 'corte' | 'repeticao' | 'escala' | 'vazado' | 'sobreposicao' | 'gravacao'
const props = withDefaults(defineProps<{
  mode?: Mode
  fill?: 'w' | 'k'
  bg?: 'k' | 'w' | 'none'
  photo?: string
  interactive?: boolean
  cycle?: number
  label?: boolean
}>(), { mode: 'base', fill: 'w', bg: 'k', photo: 'img/lookbook.jpg', interactive: false, cycle: 0, label: false })

const order: Mode[] = ['base', 'corte', 'repeticao', 'escala', 'vazado', 'sobreposicao', 'gravacao']
const names: Record<Mode, string> = {
  base: 'Original', corte: 'Cortar', repeticao: 'Repetir', escala: 'Escalar',
  vazado: 'Vazar', sobreposicao: 'Sobrepor', gravacao: 'Gravar',
}
const current = ref<Mode>(props.mode)
watch(() => props.mode, m => (current.value = m))

const base = import.meta.env.BASE_URL
const mask = `url(${base}assets/marca/simbolo-branco.png)`
const photoUrl = computed(() => `url(${base}assets/${props.photo})`)
const fillColor = computed(() => (props.fill === 'w' ? 'var(--w)' : 'var(--k)'))

let timer: ReturnType<typeof setInterval> | undefined
function next() { current.value = order[(order.indexOf(current.value) + 1) % order.length] }
onMounted(() => { if (props.cycle) timer = setInterval(next, props.cycle) })
onUnmounted(() => timer && clearInterval(timer))
function pick(m: Mode) { current.value = m; if (timer) { clearInterval(timer); timer = undefined } }
</script>

<template>
  <div class="mut" :class="[`bg-${bg}`, `m-${current}`]" :style="{ '--mask': mask, '--fill': fillColor, '--photo': photoUrl }">
    <div class="mut__stage">
      <div class="mut__layer mut__ghost" />
      <div class="mut__layer mut__main" />
    </div>
    <div v-if="label" class="mut__label t-mono-s">{{ names[current] }}</div>
    <div v-if="interactive" class="mut__ui">
      <button v-for="m in order" :key="m" class="t-mono-s" :class="{ on: m === current }" @click.stop="pick(m)">{{ names[m] }}</button>
    </div>
  </div>
</template>

<style scoped>
.mut { position: relative; width: 100%; height: 100%; overflow: hidden; }
.bg-k { background: var(--k); }
.bg-w { background: var(--w); }
.bg-none { background: transparent; }
.mut__stage { position: absolute; inset: 0; }
.mut__layer {
  position: absolute; inset: 0;
  background: var(--fill);
  -webkit-mask-image: var(--mask); mask-image: var(--mask);
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-position: 50% 50%; mask-position: 50% 50%;
  -webkit-mask-size: auto 72%; mask-size: auto 72%;
  transition: -webkit-mask-size .9s cubic-bezier(.7,0,.2,1), mask-size .9s cubic-bezier(.7,0,.2,1),
              -webkit-mask-position .9s cubic-bezier(.7,0,.2,1), mask-position .9s cubic-bezier(.7,0,.2,1),
              transform .9s cubic-bezier(.7,0,.2,1), opacity .6s ease, background .4s ease;
}
.mut__ghost { opacity: 0; }

/* CORTAR — o símbolo extrapola o quadro; só um fragmento permanece */
.m-corte .mut__layer { -webkit-mask-size: auto 250%; mask-size: auto 250%; -webkit-mask-position: 18% 30%; mask-position: 18% 30%; }

/* REPETIR — padrão contínuo, em movimento lento */
.m-repeticao .mut__layer {
  -webkit-mask-repeat: repeat; mask-repeat: repeat;
  -webkit-mask-size: auto 22%; mask-size: auto 22%;
  animation: drift 14s linear infinite;
}
@keyframes drift { to { -webkit-mask-position: 0 -200%; mask-position: 0 -200%; } }

/* ESCALAR — ampliação extrema até virar textura arquitetônica */
.m-escala .mut__layer { -webkit-mask-size: auto 380%; mask-size: auto 380%; -webkit-mask-position: 50% 54%; mask-position: 50% 54%; }

/* VAZAR — a forma vira janela para a fotografia da coleção */
.m-vazado .mut__main { background: var(--photo) center / cover no-repeat; filter: grayscale(1) contrast(1.25); -webkit-mask-size: auto 92%; mask-size: auto 92%; }

/* SOBREPOR — duplicação deslocada, como impressão fora de registro */
.m-sobreposicao .mut__ghost { opacity: .32; transform: translate(7%, 3%); }
.m-sobreposicao .mut__main { transform: translate(-4%, -2%); }

/* GRAVAR — meio-tom de serigrafia / gravação a laser */
.m-gravacao .mut__main {
  background: radial-gradient(circle, var(--fill) 42%, transparent 44%) 0 0 / 7px 7px;
  -webkit-mask-size: auto 86%; mask-size: auto 86%;
}

.mut__label { position: absolute; left: 12px; top: 10px; color: var(--r); }
.bg-k .mut__label { color: var(--r); }
.mut__ui { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-wrap: wrap; gap: 0; border-top: 1px solid rgba(127,127,127,.4); background: rgba(10,10,10,.6); backdrop-filter: blur(4px); }
.bg-w .mut__ui { background: rgba(242,240,235,.75); }
.mut__ui button { flex: 1; padding: 12px 6px; color: inherit; background: transparent; border: 0; border-right: 1px solid rgba(127,127,127,.35); cursor: pointer; color: var(--g); }
.bg-k .mut__ui button { color: #aaa; }
.mut__ui button:hover { color: var(--r); }
.mut__ui button.on { background: var(--r); color: var(--k) !important; }
@media (prefers-reduced-motion: reduce) { .mut__layer { transition: none; animation: none !important; } }
</style>
