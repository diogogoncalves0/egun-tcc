import { defineAppSetup } from '@slidev/types'

// Em modo de impressão/exportação (PDF/PNG), desliga animações e transições
// para que cada slide seja capturado no estado final.
export default defineAppSetup(({ router }) => {
  const apply = (to: any) => {
    const q = to?.query ?? {}
    const isPrint = 'print' in q || to?.name === 'export' || to?.name === 'print'
      || String(to?.path ?? '').startsWith('/export') || String(to?.path ?? '').startsWith('/print')
    if (typeof document !== 'undefined')
      document.documentElement.classList.toggle('egun-print', isPrint)
  }
  router.afterEach(apply)
  apply(router.currentRoute?.value)
})
