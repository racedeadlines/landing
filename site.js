const scrollcraft = window.ScrollCraft?.mount(document.body)

const folio = document.querySelector(".chapter-folio")
const closeSection = document.querySelector(".close-section")
const chapters = ["follow", "entry", "friends"].map((name) => ({
  name,
  section: document.querySelector(`[data-chapter="${name}"]`),
  link: document.querySelector(`[data-folio-link="${name}"]`),
}))

let folioFrame = 0

function updateFolio() {
  folioFrame = 0
  if (!folio || chapters.some(({ section, link }) => !section || !link)) return

  const readingLine = window.scrollY + window.innerHeight * 0.46
  let active = -1

  chapters.forEach(({ section }, index) => {
    if (readingLine >= section.offsetTop) active = index
  })

  chapters.forEach(({ name, link }, index) => {
    const isActive = index === active
    const isComplete = active > index

    link.classList.toggle("is-active", isActive)
    link.classList.toggle("is-complete", isComplete)

    if (isActive) {
      link.setAttribute("aria-current", "step")
      folio.setAttribute("data-sc-verify-state", name)
    } else {
      link.removeAttribute("aria-current")
    }
  })

  if (active < 0) folio.setAttribute("data-sc-verify-state", "overview")
  const closeIsReading = closeSection && readingLine >= closeSection.offsetTop
  folio.classList.toggle(
    "is-inverted",
    (active === 1 || closeIsReading) && window.innerWidth > 800,
  )
}

function requestFolioUpdate() {
  if (folioFrame) return
  folioFrame = window.requestAnimationFrame(updateFolio)
}

window.addEventListener("scroll", requestFolioUpdate, { passive: true })
window.addEventListener("resize", requestFolioUpdate, { passive: true })

document.fonts?.ready.then(() => {
  scrollcraft?.layout()
  updateFolio()
})

updateFolio()
