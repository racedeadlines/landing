const races = [
  "BMW Berlin Marathon", "Boston Marathon", "Bank of America Chicago Marathon",
  "TCS London Marathon", "TCS New York City Marathon", "TCS Sydney Marathon",
  "Tokyo Marathon", "Shanghai Marathon", "Sanlam Cape Town Marathon",
  "Taipei Marathon", "Hong Kong 100", "Credit Union Cherry Blossom 10 Mile Run",
  "Big Sur International Marathon", "Osaka Marathon",
  "Valencia Marathon Trinidad Alfonso Zurich", "NN Marathon Rotterdam",
  "Copenhagen Marathon", "Irish Life Dublin Marathon", "Kyoto Marathon",
  "Fukuoka Marathon", "Nagoya Women's Marathon", "Kumamoto Castle Marathon",
  "United Airlines NYC Half", "RBC Brooklyn Half", "Royal Parks Half Marathon",
  "AJ Bell Great North Run", "London Landmarks Half Marathon",
  "GENERALI Berlin Half Marathon", "Copenhagen Half Marathon",
  "Independence Blue Cross Broad Street Run",
  "Northside Hospital Peachtree Road Race", "ASICS Falmouth Road Race",
  "Dipsea Race", "Delta Dental Mount Washington Road Race",
  "Western States Endurance Run", "Hardrock Hundred Endurance Run",
  "Leadville Trail 100 Run", "High Lonesome 100", "The San Francisco Marathon",
  "ASICS Los Angeles Marathon", "Oakland Marathon", "Napa Valley Marathon",
  "Golden Gate Half Marathon",
]

// The track is duplicated so the -50% translate in @keyframes ticker loops seamlessly.
const track = document.querySelector(".race-ticker-track")
if (track) {
  for (const race of [...races, ...races]) {
    const item = document.createElement("span")
    item.className = "ticker-item"
    item.innerHTML = `<span>${race}</span><i>↗</i>`
    track.append(item)
  }
}

// Header only grows a background once it is no longer over the hero's top edge.
const header = document.querySelector(".site-header")
if (header) {
  const syncHeader = () => header.classList.toggle("is-stuck", window.scrollY > 12)
  syncHeader()
  addEventListener("scroll", syncHeader, { passive: true })
}

// Cards rise into place as they enter the viewport. Without IntersectionObserver
// (or with reduced motion, where .reveal is already neutralised in CSS) the
// elements simply stay put, so no fallback is needed beyond revealing them.
const revealables = document.querySelectorAll(".reveal")
if (typeof IntersectionObserver === "function") {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add("is-visible")
      observer.unobserve(entry.target)
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 })

  for (const el of revealables) observer.observe(el)
} else {
  for (const el of revealables) el.classList.add("is-visible")
}

/*
  U+1FAF5 (the hand pointing at the viewer) is an Emoji 14 glyph: platforms older
  than iOS 15.4, Android 12L, or Windows 11 ship no artwork for it and draw a tofu
  box. CSS has no fallback for a missing glyph, so rasterise it on a canvas
  alongside a codepoint no font can possibly have — if the two come out identical,
  the glyph is missing and the element's data-fallback replaces it.

  A browser that blocks canvas readback returns identical blanks for both, which
  lands on the fallback. That is the safe direction: the fallback always renders.
*/
const EMOJI_FONT =
  '24px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'
const NEVER_ASSIGNED = "\u{E0000}"

function glyphIsMissing(glyph) {
  const canvas = document.createElement("canvas")
  canvas.width = 32
  canvas.height = 32

  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return false

  ctx.font = EMOJI_FONT
  ctx.textBaseline = "top"

  const rasterise = (ch) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillText(ch, 0, 0)
    return canvas.toDataURL()
  }

  return rasterise(glyph) === rasterise(NEVER_ASSIGNED)
}

for (const el of document.querySelectorAll("[data-fallback]")) {
  const glyph = el.textContent.trim()
  if (glyph && glyphIsMissing(glyph)) el.textContent = el.dataset.fallback
}
