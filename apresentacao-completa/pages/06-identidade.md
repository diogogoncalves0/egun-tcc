---
transition: egun-drop
sec: 06 Identidade
---

<Divider n="06" title="Identidade visual" sub="Logotipo, símbolo, versões, tipografia, cor, sistema gráfico e aplicações." mode="gravacao" />

---
sec: 06 Identidade
chrome: false
---

<div class="absolute left-0 top-0 bottom-0 bg-w flex items-center justify-center" style="width: 50%"><div class="wipe"><Logo v="principal" c="preto" h="190px" /></div></div>
<div class="absolute right-0 top-0 bottom-0 bg-k flex items-center justify-center" style="width: 50%"><div class="wipe" style="animation-delay: .25s"><Logo v="principal" c="branco" h="190px" /></div></div>
<div class="absolute left-16 top-14" style="color: var(--k)"><Kicker n="06.1" label="Logotipo oficial" /></div>
<div class="absolute right-16 top-14"><Tag t="original" label="Arquivo oficial · PDF da marca" /></div>
<div class="absolute left-16 bottom-14 t-mono-s" style="color: var(--k)">Positivo</div>
<div class="absolute right-16 bottom-14 t-mono-s">Negativo</div>

---
class: light
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.2" label="Símbolo · anatomia" /><Tag t="validar" label="Leitura a confirmar com o autor" /></div>
<div class="absolute top-20 bottom-14 flex justify-center" style="left: 380px; width: 420px"><Logo v="simbolo" c="preto" h="560px" /></div>
<div class="absolute" style="left: 64px; top: 150px; width: 300px">
  <div v-click class="anat"><span class="t-mono-s red-t">A</span><b>Tridente superior</b><p class="t-tiny gray-t">Diálogo com o garfo; abertura para cima.</p></div>
  <div v-click class="anat" style="margin-top: 50px"><span class="t-mono-s red-t">B</span><b>Círculo aberto</b><p class="t-tiny gray-t">Ciclo e ancestralidade; interrompido pelo eixo.</p></div>
  <div v-click class="anat" style="margin-top: 50px"><span class="t-mono-s red-t">C</span><b>Tridente inferior espelhado</b><p class="t-tiny gray-t">Simetria vertical: o que sobe, desce.</p></div>
</div>
<div class="absolute" style="right: 64px; top: 190px; width: 300px">
  <div v-click class="anat"><span class="t-mono-s red-t">D</span><b>Eixo vertical</b><p class="t-tiny gray-t">Caminho que atravessa a forma.</p></div>
  <div v-click class="anat" style="margin-top: 50px"><span class="t-mono-s red-t">E</span><b>Estrela de quatro pontas</b><p class="t-tiny gray-t">Orientação, encruzilhada, quatro direções.</p></div>
  <div v-click class="anat" style="margin-top: 50px"><span class="t-mono-s red-t">F</span><b>Curva em espiral</b><p class="t-tiny gray-t">Movimento e giro: a marca em transformação.</p></div>
</div>

<style>
.anat { border-top: 1px solid var(--k); padding-top: 8px; display: grid; grid-template-columns: 22px 1fr; column-gap: 6px; }
.anat p { grid-column: 2; margin-top: 2px; }
</style>

<!--
As leituras de significado são hipóteses dos autores sobre formas presentes no arquivo oficial. Antes da banca, confirmar a intenção original do símbolo.
-->

---
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.3" label="Versões" /><Tag t="original" label="4 do PDF oficial" /><Tag t="validar" label="2 pendentes" /></div>
<div class="absolute left-16 right-16 top-28 bottom-14 grid grid-cols-3 grid-rows-2 gap-4">
  <div class="bg-w flex flex-col items-center justify-center relative"><Logo v="principal" c="preto" h="88px" /><span class="ver t-mono-s" style="color: var(--k)">Principal · positivo</span></div>
  <div class="flex flex-col items-center justify-center relative" style="border: 1px solid #333"><Logo v="principal" c="branco" h="88px" /><span class="ver t-mono-s">Principal · negativo</span></div>
  <div class="text-white"><Placeholder label="Condensada" /></div>
  <div class="bg-w flex flex-col items-center justify-center relative"><Logo v="simbolo" c="preto" h="160px" /><span class="ver t-mono-s" style="color: var(--k)">Símbolo · positivo</span></div>
  <div class="flex flex-col items-center justify-center relative" style="border: 1px solid #333"><Logo v="simbolo" c="branco" h="160px" /><span class="ver t-mono-s">Símbolo · negativo</span></div>
  <div class="text-white"><Placeholder label="Assinatura" /></div>
</div>
<div class="absolute left-16 bottom-5 t-mono-s gray-t">A forma pode variar por coleção e suporte. A regra fixa é monocromática: preto, branco ou vazado, nunca cor aplicada ao logo.</div>

<style>
.ver { position: absolute; left: 14px; bottom: 12px; }
</style>

---
class: light
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.4" label="Tipografia" /><Tag t="original" label="Fonte indicada no material original" /></div>
<div class="absolute left-12 top-16 t-display t-tight" style="font-size: 400px; line-height: .9; text-transform: none">Aa</div>
<div class="absolute left-16 bottom-14" style="width: 560px">
  <div class="t-display t-m">Bespoke Sans</div>
  <p class="t-small gray-t" style="margin-top: 8px">Grotesca contemporânea de desenho preciso, com itálicos expressivos. Distribuição gratuita pela Fontshare (Indian Type Foundry). <b>Confirmar a licença para uso comercial.</b></p>
  <div class="t-body" style="margin-top: 14px; letter-spacing: .02em">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz · 0123456789 · ÁÉÍÕÇ</div>
</div>
<div class="absolute right-16 top-28" style="width: 500px">
  <table class="etable"><tbody>
    <tr><th>Nível</th><th>Peso</th><th>Uso</th></tr>
    <tr><td class="t-display" style="font-size: 30px">Display</td><td>800 itálico · caixa alta</td><td>Manchetes, campanha</td></tr>
    <tr><td style="font-size: 22px; font-weight: 700">Título</td><td>700</td><td>Seções, produto</td></tr>
    <tr><td style="font-size: 17px; font-weight: 500">Texto</td><td>400 / 500</td><td>Corpo, etiqueta</td></tr>
    <tr><td class="t-mono-s">Apoio mono</td><td>JetBrains Mono</td><td>Códigos, fontes, numeração</td></tr>
  </tbody></table>
</div>

---
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.5" label="Experimentações tipográficas" /><Tag t="proposta" /></div>
<div class="absolute left-16 top-24 t-display t-tight rise" style="font-size: 150px; line-height: .82">Quem</div>
<div class="absolute top-24 t-display t-tight t-outline-w rise rise-1" style="left: 520px; font-size: 150px; line-height: .82">abre</div>
<div class="absolute left-16 t-display t-tight red-t rise rise-2" style="top: 230px; font-size: 150px; line-height: .82">caminho</div>
<div class="absolute right-16 t-display t-vert rise rise-3" style="top: 90px; font-size: 64px">não pede</div>
<div class="absolute left-16 t-display t-tight rise rise-4" style="top: 360px; font-size: 150px; line-height: .82; clip-path: inset(0 0 42% 0)">passagem.</div>
<div class="absolute left-16 t-display t-tight t-outline-w rise rise-5" style="top: 360px; font-size: 150px; line-height: .82; clip-path: inset(58% 0 0 0); transform: translateX(18px)">passagem.</div>
<div class="absolute left-16 right-16 bottom-14 grid grid-cols-4 gap-6">
  <div class="card"><div class="t-mono-s red-t">Escala extrema</div><p class="t-tiny gray-t" style="margin-top: 4px">Palavras que estouram a margem.</p></div>
  <div class="card"><div class="t-mono-s red-t">Contorno × massa</div><p class="t-tiny gray-t" style="margin-top: 4px">Presença e ausência na mesma linha.</p></div>
  <div class="card"><div class="t-mono-s red-t">Corte deslocado</div><p class="t-tiny gray-t" style="margin-top: 4px">Corte horizontal com deslocamento, como a operação "cortar".</p></div>
  <div class="card"><div class="t-mono-s red-t">Eixo vertical</div><p class="t-tiny gray-t" style="margin-top: 4px">Texto em pé, como o eixo do símbolo.</p></div>
</div>

---
sec: 06 Identidade
chrome: false
---

<div class="absolute top-0 bottom-0 left-0 flex" style="right: 0">
  <div class="h-full relative" style="width: 62%; background: #0a0a0a">
    <div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.6" label="Paleta cromática" /><Tag t="validar" label="Códigos a confirmar" /></div>
    <div class="absolute left-16 bottom-14"><div class="t-display t-l">Preto</div><div class="t-mono" style="margin-top: 8px">#0A0A0A · base · 70%</div></div>
  </div>
  <div class="h-full relative" style="width: 28%; background: #f2f0eb; color: #0a0a0a">
    <div class="absolute left-10 bottom-14"><div class="t-display t-m">Branco<br>papel</div><div class="t-mono" style="margin-top: 8px">#F2F0EB · 25%</div></div>
  </div>
  <div class="h-full relative" style="width: 10%; background: var(--r); color: #0a0a0a">
    <div class="absolute bottom-14 t-display t-m t-vert" style="left: 30px">Vermelho</div>
    <div class="absolute top-14 t-mono t-vert" style="left: 44px">#E1060F · 5%</div>
  </div>
</div>
<div class="absolute left-16 top-40" style="width: 520px">
  <p class="t-body">Preto, branco e vermelho vêm do material original. O vermelho remete à gravata de Zé Pilintra e funciona como <b>acento</b>: pesponto, etiqueta, destaque tipográfico.</p>
  <p class="t-body red-t" style="margin-top: 14px"><b>Regra:</b> o vermelho nunca entra no logotipo nem no símbolo.</p>
</div>

---
class: light
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.7" label="Sistema gráfico" /><Tag t="proposta" label="Sistematizado a partir do material original" /></div>
<div class="absolute left-16 right-16 top-28 bottom-14 grid grid-cols-3 grid-rows-2 gap-5">
  <div class="sg"><div class="sg__vis" style="background: var(--k)"><div class="absolute inset-4 torn-b"><Photo src="img/foto-video.jpg" /></div></div><div class="t-head">Papel rasgado</div><p class="t-tiny gray-t">Colagem como arquivo de rua; borda irregular nas fotos.</p></div>
  <div class="sg"><div class="sg__vis" style="background: #222"><Grain :opacity="0.55" /><div class="absolute inset-0 flex items-center justify-center t-display t-m" style="color: var(--w)">Grão</div></div><div class="t-head">Grão &amp; textura</div><p class="t-tiny gray-t">Ruído analógico sobre tudo: matéria, não pixel.</p></div>
  <div class="sg"><div class="sg__vis bg-w flex flex-col justify-center gap-5 px-8"><div class="rule-dash" /><div class="rule-r" style="width: 60%" /><div class="rule-dash" style="width: 80%" /></div><div class="t-head">Linha vermelha</div><p class="t-tiny gray-t">Tracejado herdado do Canva: conexão, costura, caminho.</p></div>
  <div class="sg"><div class="sg__vis" style="background: var(--k); color: var(--w); padding: 22px"><div class="t-mono-s red-t">EGUN · C01 · 001/150</div><div class="t-mono-s" style="margin-top: 8px">Ref. Zé Pilintra · Catimbó-Jurema</div><div class="t-mono-s" style="margin-top: 8px">Fonte: Simas (2023)</div></div><div class="t-head">Rótulo mono</div><p class="t-tiny gray-t">Numeração, fonte e referência: a pesquisa visível.</p></div>
  <div class="sg"><div class="sg__vis"><Photo src="img/lookbook.jpg" pos="70% center" /></div><div class="t-head">Fotografia P&amp;B</div><p class="t-tiny gray-t">Alto contraste, rua, corpo inteiro.</p></div>
  <div class="sg"><div class="sg__vis bg-w" style="background-image: linear-gradient(90deg, rgba(225,6,15,.25) 1px, transparent 1px); background-size: calc(100% / 12) 100%;"><div class="absolute t-display t-m" style="left: 8.33%; top: 18%">Grid</div><div class="absolute bg-k" style="left: 50%; right: 8.33%; top: 50%; bottom: 14%" /></div><div class="t-head">Grid assimétrico</div><p class="t-tiny gray-t">12 colunas, blocos deslocados, espaço negativo.</p></div>
</div>

<style>
.sg { display: flex; flex-direction: column; gap: 6px; }
.sg__vis { position: relative; flex: 1; overflow: hidden; }
</style>

---
sec: 06 Identidade
---

<div class="absolute left-16 top-14 flex gap-6 items-center"><Kicker n="06.8" label="Aplicações da identidade" /><Tag t="proposta" label="Mockups conceituais" /></div>
<div class="absolute left-16 right-16 top-28 bottom-14 grid grid-cols-12 gap-5">
  <!-- tag pendurada -->
  <div class="col-span-3 flex flex-col">
    <div class="flex-1 flex items-center justify-center" style="background: #1a1a1a">
      <div class="relative bg-w" style="width: 150px; height: 270px; padding: 18px 14px; color: var(--k); transform: rotate(-4deg); box-shadow: 0 20px 40px rgba(0,0,0,.5)">
        <div class="absolute" style="top: 10px; left: 50%; width: 12px; height: 12px; border-radius: 50%; background: #1a1a1a; transform: translateX(-50%)" />
        <div style="margin-top: 22px"><Logo v="simbolo" c="preto" h="70px" class="mx-auto" /></div>
        <div class="t-display" style="font-size: 26px; margin-top: 14px; text-align: center">EGUN</div>
        <div class="rule-dash" style="margin: 10px 0" />
        <div class="t-mono-s" style="font-size: 8px">C01 · Exu &amp; Zé Pilintra<br>Calça baggy · 001/150</div>
      </div>
    </div>
    <div class="t-head" style="margin-top: 10px">Tag pendurada</div>
  </div>
  <!-- sacola -->
  <div class="col-span-3 flex flex-col">
    <div class="flex-1 flex items-center justify-center" style="background: var(--paper)">
      <div class="relative" style="width: 190px; height: 230px; background: var(--k); overflow: hidden">
        <div class="absolute" style="top: -38px; left: 50%; width: 90px; height: 70px; border: 6px solid var(--k); border-radius: 50%; transform: translateX(-50%)" />
        <div class="absolute inset-0"><MutantSymbol mode="corte" fill="w" bg="none" /></div>
        <div class="absolute left-3 bottom-3 t-mono-s" style="color: var(--w)">EGUN</div>
      </div>
    </div>
    <div class="t-head" style="margin-top: 10px">Sacola · corte</div>
  </div>
  <!-- story -->
  <div class="col-span-3 flex flex-col">
    <div class="flex-1 flex items-center justify-center" style="background: #1a1a1a">
      <div class="relative overflow-hidden" style="width: 150px; height: 266px; border-radius: 14px; border: 3px solid #333">
        <Photo src="img/campanha-rua.jpg" pos="75% center" />
        <div class="absolute left-3 right-3 top-3 flex gap-1"><i class="block h-[2px] flex-1 bg-white" /><i class="block h-[2px] flex-1 bg-white/40" /><i class="block h-[2px] flex-1 bg-white/40" /></div>
        <div class="absolute left-3 bottom-10 t-display" style="font-size: 20px; line-height: .9; color: var(--w)">Quem abre<br>caminho</div>
        <div class="absolute left-3 bottom-4 bg-r t-mono-s" style="font-size: 8px; padding: 2px 5px">01 / Sinal</div>
      </div>
    </div>
    <div class="t-head" style="margin-top: 10px">Story · campanha</div>
  </div>
  <!-- patch -->
  <div class="col-span-3 flex flex-col">
    <div class="flex-1 flex items-center justify-center" style="background: var(--w)">
      <div class="relative flex items-center justify-center" style="width: 170px; height: 170px; border-radius: 50%; background: var(--k); box-shadow: 0 0 0 6px var(--k), 0 0 0 9px #3a3a3a, 0 0 0 10px var(--k)">
        <div style="width: 120px; height: 140px"><MutantSymbol mode="gravacao" fill="w" bg="none" /></div>
      </div>
    </div>
    <div class="t-head" style="margin-top: 10px">Patch bordado · gravar</div>
  </div>
</div>
