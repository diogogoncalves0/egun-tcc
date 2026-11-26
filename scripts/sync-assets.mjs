// Copia /assets (marca + imagens) para a pasta public/ de cada apresentação.
// O Slidev serve apenas o public/ da pasta da apresentação; assim as duas
// apresentações compartilham uma única fonte de verdade em /assets.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const decks = ['apresentacao-completa', 'apresentacao-banca']
const folders = ['marca', 'img']

for (const deck of decks) {
  const target = resolve(root, deck, 'public', 'assets')
  if (existsSync(target)) rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  for (const f of folders) {
    cpSync(resolve(root, 'assets', f), resolve(target, f), { recursive: true })
  }
  console.log(`[sync] assets -> ${deck}/public/assets`)
}
