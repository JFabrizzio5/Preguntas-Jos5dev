// Pide cada cuadro, espera a que termine y lo manda a ffmpeg: no se pierde ninguno aunque tu equipo sea lento.
// Uso: node grabar.mjs salida.mp4 [pasadas=64] [cuadros por segundo=30]
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const [salida = 'salida.mp4', pasadas = 64, fps = 30] = process.argv.slice(2)
const pagina = await readFile(new URL('./index.html', import.meta.url))
const s = createServer((_, r) => r.setHeader('content-type', 'text/html; charset=utf-8').end(pagina)).listen(0, '127.0.0.1')
await new Promise(r => s.once('listening', r))
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] })
const p = await b.newPage({ viewport: { width: 1080, height: 1080 } })
p.on('pageerror', e => { console.error(e.message); process.exit(1) })
await p.goto(`http://127.0.0.1:${s.address().port}/?grabar&pasadas=${pasadas}`)
await p.waitForFunction(() => window.listo)
const f = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-r', String(fps), '-i', '-', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', salida], { stdio: ['pipe', 'inherit', 'inherit'] })
const total = Math.round(await p.evaluate(() => window.duracion) * fps)
for (let i = 0; i < total; i++) {
  const d = await p.evaluate(t => { cuadro(t); return document.querySelector('canvas').toDataURL('image/jpeg', .96).split(',')[1] }, i / fps)
  if (!f.stdin.write(Buffer.from(d, 'base64'))) await new Promise(r => f.stdin.once('drain', r))
  if (i % fps === 0) console.log(`${i}/${total}`)
}
f.stdin.end()
await new Promise(r => f.on('close', r))
await b.close(); s.close(); console.log(salida)
