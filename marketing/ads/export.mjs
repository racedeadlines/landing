#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"

const require = createRequire(path.join(process.cwd(), "package.json"))
const { chromium } = require("playwright-core")

const url = process.argv[2] || "http://localhost:4500/marketing/ads/creative-board.html"
const output = process.argv[3] || "/Users/andrew/Git/racedeadlines/landing/marketing/ads/exports"
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

fs.mkdirSync(output, { recursive: true })

const browser = await chromium.launch({ executablePath: chrome, headless: true })
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: "networkidle" })
await page.evaluate(() => document.fonts.ready)

for (const element of await page.locator("[data-width][data-height]").all()) {
  const id = await element.getAttribute("id")
  const width = await element.getAttribute("data-width")
  const height = await element.getAttribute("data-height")
  await element.screenshot({ path: path.join(output, `${id}-${width}x${height}.png`) })
}

await browser.close()
