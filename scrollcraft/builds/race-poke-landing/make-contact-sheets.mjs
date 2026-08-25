#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"

const require = createRequire(path.join(process.cwd(), "package.json"))
const { chromium } = require("playwright-core")

const base = process.argv[2] || "http://localhost:4500"
const landing = process.argv[3] || "/Users/andrew/Git/racedeadlines/landing"
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const sheets = [
  { name: "final-desktop", frames: ["00", "04", "08", "12", "16", "20", "25", "31"], width: 1500 },
  { name: "mobile", frames: ["00", "04", "08", "13", "15", "19", "25", "31"], width: 1320 },
  { name: "reduced", frames: ["00", "04", "08", "12", "16", "20", "25", "31"], width: 1500 },
]

const browser = await chromium.launch({ executablePath: chrome, headless: true })

for (const sheet of sheets) {
  const page = await browser.newPage({ viewport: { width: sheet.width, height: 900 }, deviceScaleFactor: 1 })
  const figures = sheet.frames.map((frame) => `
    <figure>
      <img src="${base}/scrollcraft/lab/${sheet.name}/${frame}.png" alt="">
      <figcaption>${sheet.name} · ${frame}</figcaption>
    </figure>
  `).join("")

  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          * { box-sizing: border-box; }
          body { width: ${sheet.width}px; margin: 0; background: #0b2416; padding: 22px; font-family: -apple-system, sans-serif; }
          header { display: flex; justify-content: space-between; margin: 0 0 18px; color: #eef7f0; }
          h1 { margin: 0; font-size: 20px; }
          p { margin: 0; color: #9dc0a8; font-size: 13px; }
          main { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
          figure { position: relative; overflow: hidden; margin: 0; border: 1px solid rgba(255,255,255,.18); background: #f4f7f3; }
          img { display: block; width: 100%; height: auto; }
          figcaption { position: absolute; right: 7px; bottom: 7px; border-radius: 999px; background: rgba(7,30,17,.82); padding: 4px 7px; color: #fff; font-size: 10px; }
        </style>
      </head>
      <body>
        <header><h1>Race Poke scroll verification</h1><p>${sheet.name} · 8 sampled frames</p></header>
        <main>${figures}</main>
      </body>
    </html>
  `, { waitUntil: "networkidle" })
  await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())))

  const output = path.join(landing, "scrollcraft", "lab", sheet.name, "contact-sheet.png")
  fs.mkdirSync(path.dirname(output), { recursive: true })
  await page.screenshot({ path: output, fullPage: true })
  await page.close()
}

await browser.close()
