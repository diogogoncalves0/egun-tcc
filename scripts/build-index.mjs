// Gera dist/index.html: página de entrada que leva às duas apresentações.
import { writeFileSync, mkdirSync, cpSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
mkdirSync(dist, { recursive: true })
cpSync(resolve(root, 'assets/marca/simbolo-branco.png'), resolve(dist, 'simbolo-branco.png'))

writeFileSync(resolve(dist, 'index.html'), `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>EGUN — TCC Publicidade e Propaganda</title>
<style>
  *{box-sizing:border-box;margin:0}
  body{background:#0a0a0a;color:#f2f0eb;font:16px/1.4 ui-sans-serif,system-ui,Arial;min-height:100vh;display:grid;grid-template-columns:1fr 1fr}
  aside{display:grid;place-items:center;border-right:1px solid #222}
  aside img{width:38%;opacity:.95}
  main{display:flex;flex-direction:column;justify-content:center;padding:8vw}
  small{font-family:ui-monospace,monospace;letter-spacing:.2em;color:#e1060f;text-transform:uppercase}
  h1{font-size:clamp(48px,9vw,140px);line-height:.85;font-weight:900;font-style:italic;letter-spacing:-.04em;margin:.2em 0 .5em}
  a{display:flex;justify-content:space-between;color:inherit;text-decoration:none;border-top:1px solid #333;padding:1.1em 0;font-size:clamp(18px,2vw,26px);font-weight:700;text-transform:uppercase}
  a:hover{color:#e1060f}
  @media (max-width:760px){body{grid-template-columns:1fr}aside{padding:12vw 0;border:0}}
</style></head><body>
<aside><img src="simbolo-branco.png" alt="Símbolo oficial EGUN"></aside>
<main><small>TCC · Publicidade e Propaganda · Uniritter</small><h1>EGUN</h1>
<a href="completa/">Apresentação completa <span>→</span></a>
<a href="banca/">Apresentação para a banca <span>→</span></a>
</main></body></html>`)
console.log('[index] dist/index.html')
