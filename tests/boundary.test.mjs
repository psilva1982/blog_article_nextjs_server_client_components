// Builds and starts the app, then inspects what actually reaches the browser.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { after, before, test } from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { gzipSync } from 'node:zlib'

const APP = 'http://localhost:3100'
const NEXT = 'node_modules/next/dist/bin/next'

let app

function next(...args) {
  return spawn(process.execPath, [NEXT, ...args], { stdio: ['ignore', 'ignore', 'inherit'] })
}

async function read(path) {
  const response = await fetch(APP + path)
  assert.equal(response.status, 200, path)
  return response.text()
}

async function readScripts(path) {
  const sources = (await read(path)).matchAll(/<script[^>]+src="([^"]+)"(?![^>]*noModule)/gi)
  const urls = [...new Set([...sources].map(([, src]) => src))]
  return Promise.all(urls.map(read))
}

async function scriptSize(path) {
  const scripts = await readScripts(path)
  return scripts.reduce((total, code) => total + gzipSync(code).length, 0)
}

before(async () => {
  const [code] = await once(next('build'), 'exit')
  assert.equal(code, 0, 'next build failed')
  app = next('start', '-p', '3100')
  for (let i = 0; i < 100; i++) {
    if (await fetch(APP).then(() => true, () => false)) return
    await sleep(100)
  }
  throw new Error('The app did not start')
})

after(() => app?.kill())

test('Client Components are in the first HTML too', async () => {
  const html = await read('/')
  assert.match(html, /<legend>Acabamento<\/legend>/)
  assert.match(html, /<output>R\$\s489,00<\/output>/)
})

test('importing the manual from a client file ships its library', async () => {
  const [assembled, boxed] = await Promise.all([scriptSize('/assembled'), scriptSize('/boxed')])
  const extra = boxed - assembled

  console.log(`assembled: ${(assembled / 1000).toFixed(1)} kB, boxed: ${(boxed / 1000).toFixed(1)} kB`)
  assert.ok(extra > 25_000, `expected a heavier box, got ${extra} extra bytes`)
})

test('both versions show the same manual', async () => {
  for (const path of ['/assembled', '/boxed']) {
    assert.match(await read(path), /<strong>40 minutos<\/strong>/)
  }
})

test('the supplier cost never leaves the server', async () => {
  const everything = [await read('/'), ...(await readScripts('/'))].join('\n')
  assert.doesNotMatch(everything, /supplierCost|21990/)
})

test('reviews are streamed after the fallback', async () => {
  const html = await read('/')
  assert.ok(html.indexOf('Procurando quem já montou') < html.indexOf('Otávio'))
})
