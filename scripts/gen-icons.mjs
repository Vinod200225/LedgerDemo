// Generates PWA icons (no external deps) using only Node's zlib.
// Draws a gradient rounded-square with a white ascending bar-chart mark.
import zlib from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'

const CRC_TABLE = (() => {
  const t = []
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

function crc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

// hex -> [r,g,b]
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
const C1 = hex('#6366f1')
const C2 = hex('#4338ca')
const lerp = (a, b, t) => Math.round(a + (b - a) * t)

function makePng(size) {
  const r = size * 0.1875 // corner radius (96/512)
  const raw = Buffer.alloc(size * (size * 4 + 1))
  let p = 0

  // bar-chart geometry (normalized 0..1)
  const bars = [
    { x0: 0.30, x1: 0.41, top: 0.56 },
    { x0: 0.445, x1: 0.555, top: 0.44 },
    { x0: 0.59, x1: 0.70, top: 0.30 }
  ]
  const baseY = 0.72

  for (let y = 0; y < size; y++) {
    raw[p++] = 0 // filter: none
    for (let x = 0; x < size; x++) {
      // rounded-rect alpha
      let inside = true
      const cx = Math.min(x, size - x), cy = Math.min(y, size - y)
      if (cx < r && cy < r) {
        const dx = r - cx, dy = r - cy
        if (dx * dx + dy * dy > r * r) inside = false
      }
      if (!inside) { raw[p++] = 0; raw[p++] = 0; raw[p++] = 0; raw[p++] = 0; continue }

      // diagonal gradient
      const t = (x + y) / (2 * size)
      let rr = lerp(C1[0], C2[0], t), gg = lerp(C1[1], C2[1], t), bb = lerp(C1[2], C2[2], t)

      // white bars
      const nx = x / size, ny = y / size
      for (const b of bars) {
        if (nx >= b.x0 && nx <= b.x1 && ny >= b.top && ny <= baseY) { rr = gg = bb = 255; break }
      }

      raw[p++] = rr; raw[p++] = gg; raw[p++] = bb; raw[p++] = 255
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8   // bit depth
  ihdr[9] = 6   // color type RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ])
}

mkdirSync('public/icons', { recursive: true })
for (const s of [192, 512]) {
  writeFileSync(`public/icons/${s}.png`, makePng(s))
  console.log(`wrote public/icons/${s}.png`)
}
