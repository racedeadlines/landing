#!/usr/bin/env node
import path from "node:path"
import { createRequire } from "node:module"

const require = createRequire(path.join(process.cwd(), "package.json"))
const { chromium } = require("playwright-core")

const base = process.argv[2] || "http://localhost:4500"
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const routes = [
  "/",
  "/download/",
  "/terms/",
  "/privacy/",
  "/community-guidelines/",
  "/support/",
  "/delete-account/",
]

const browser = await chromium.launch({ executablePath: chrome, headless: true })
const checks = []

function record(name, pass, detail) {
  checks.push({ name, pass, detail })
}

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  const failedRequests = []
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  page.on("pageerror", (error) => errors.push(String(error)))
  page.on("requestfailed", (request) => failedRequests.push(request.url()))

  const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts?.ready)
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto"
    document.body.style.scrollBehavior = "auto"
    for (const image of document.images) image.loading = "eager"
    const maximum = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
    for (let y = 0; y < maximum; y += innerHeight * 0.75) {
      scrollTo({ top: y, behavior: "instant" })
      await new Promise((resolve) => setTimeout(resolve, 20))
    }
    await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)))
    scrollTo({ top: 0, behavior: "instant" })
  })

  const audit = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id)
    const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index)
    const images = [...document.images].map((element) => ({
      src: element.getAttribute("src"),
      alt: element.getAttribute("alt"),
      loaded: element.complete && element.naturalWidth > 0,
    }))
    const unlabeledLinks = [...document.querySelectorAll("a")]
      .filter((element) => !(element.textContent || "").trim() && !element.getAttribute("aria-label"))
      .map((element) => element.getAttribute("href"))
    return {
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      duplicateIds: [...new Set(duplicateIds)],
      missingAlt: images.filter((image) => image.alt === null),
      failedImages: images.filter((image) => !image.loaded),
      unlabeledLinks,
      horizontalOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      bodyClass: document.body.className,
      scrollcraftReady: document.documentElement.classList.contains("sc-ready"),
    }
  })

  record(`${route} returns 200`, response?.status() === 200, response?.status())
  record(`${route} has one h1`, audit.h1Count === 1, audit.h1Count)
  record(`${route} has no duplicate IDs`, audit.duplicateIds.length === 0, audit.duplicateIds)
  record(`${route} images have alt attributes`, audit.missingAlt.length === 0, audit.missingAlt)
  record(`${route} images load`, audit.failedImages.length === 0, audit.failedImages)
  record(`${route} links have names`, audit.unlabeledLinks.length === 0, audit.unlabeledLinks)
  record(`${route} has no document overflow`, audit.horizontalOverflow <= 1, audit.horizontalOverflow)
  record(`${route} has no runtime errors`, errors.length === 0, errors)
  record(`${route} has no failed requests`, failedRequests.length === 0, failedRequests)

  if (route === "/") {
    record("landing initializes Scroll Craft", audit.scrollcraftReady, audit.scrollcraftReady)

    const landing = await page.evaluate(() => ({
      acts: [...document.querySelectorAll("[data-sc-act]")].map((element) => element.dataset.scAct),
      folioLinks: document.querySelectorAll("[data-folio-link]").length,
      chapterCount: document.querySelectorAll("[data-chapter]").length,
      entryRailWidth: document.querySelector("[data-sc-pan]")?.scrollWidth || 0,
      viewportWidth: innerWidth,
    }))
    record(
      "landing keeps the planned act sequence",
      landing.acts.join(",") === "flow,flow,pan,flow,flow,flow",
      landing.acts,
    )
    record("landing folio maps all chapters", landing.folioLinks === 3 && landing.chapterCount === 3, landing)
    record("landing entry rail has horizontal travel", landing.entryRailWidth > landing.viewportWidth, landing)

    const focusOrder = []
    await page.evaluate(() => scrollTo(0, 0))
    for (let index = 0; index < 15; index += 1) {
      await page.keyboard.press("Tab")
      focusOrder.push(await page.evaluate(() => {
        const element = document.activeElement
        const style = getComputedStyle(element)
        const rect = element.getBoundingClientRect()
        return {
          tag: element.tagName,
          href: element.getAttribute("href"),
          name: element.getAttribute("aria-label") || (element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80),
          visible: rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none",
        }
      }))
    }
    record(
      "landing keyboard focus reaches visible controls",
      focusOrder.filter((item) => item.tag === "A").every((item) => item.visible),
      focusOrder,
    )
  } else {
    record(`${route} uses document layout`, audit.bodyClass.split(/\s+/).includes("document-page"), audit.bodyClass)
  }

  await page.close()
}

for (const viewport of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const page = await browser.newPage({ viewport })
  await page.goto(base, { waitUntil: "networkidle" })
  await page.waitForSelector("html.sc-ready")
  const result = await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto"
    document.body.style.scrollBehavior = "auto"
    const follow = document.querySelector("#follow")
    const entry = document.querySelector("#entry")
    const friends = document.querySelector("#friends")
    const close = document.querySelector("#download")
    const points = [
      { top: 0, expected: "overview" },
      { top: follow.offsetTop + innerHeight * 0.5, expected: "follow" },
      { top: entry.offsetTop + innerHeight * 0.5, expected: "entry" },
      { top: friends.offsetTop + innerHeight * 0.5, expected: "friends" },
      { top: close.offsetTop + innerHeight * 0.5, expected: "friends" },
    ]
    const samples = []
    for (const point of points) {
      scrollTo({ top: point.top, behavior: "instant" })
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      samples.push({
        y: scrollY,
        expected: point.expected,
        state: document.querySelector("[data-sc-verify-state]")?.getAttribute("data-sc-verify-state"),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      })
    }
    return samples
  })
  record(
    `${viewport.name} scroll states stay in bounds`,
    result.every((sample) => sample.overflow <= 1 && sample.state === sample.expected),
    result,
  )
  await page.close()
}

const reduced = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
})
await reduced.goto(base, { waitUntil: "networkidle" })
await reduced.waitForSelector("html.sc-ready")
const reducedResult = await reduced.evaluate(() => {
  const chapter = document.querySelector(".entry-chapter")
  const stage = document.querySelector(".entry-stage")
  const rail = document.querySelector(".entry-rail")
  return {
    chapterHeight: getComputedStyle(chapter).height,
    stagePosition: getComputedStyle(stage).position,
    stageOverflow: getComputedStyle(stage).overflow,
    railDisplay: getComputedStyle(rail).display,
    railTransform: getComputedStyle(rail).transform,
    documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }
})
record(
  "reduced motion converts the pan to document flow",
  reducedResult.stagePosition === "relative" &&
    reducedResult.railDisplay === "grid" &&
    reducedResult.railTransform === "none" &&
    reducedResult.documentOverflow <= 1,
  reducedResult,
)
await reduced.close()

await browser.close()

const failed = checks.filter((check) => !check.pass)
console.log(JSON.stringify({ passed: checks.length - failed.length, failed: failed.length, checks }, null, 2))
process.exitCode = failed.length ? 1 : 0
