const comparison = document.querySelector(".fit-comparison")
const dividers = comparison.querySelectorAll('input[type="range"]')
const gaussianLabels = comparison.querySelectorAll(".fit-gaussian span")
const gaborLabels = comparison.querySelectorAll(".fit-gabor span")
let currentSplit

function showComparison(value) {
  if (value === currentSplit) return
  currentSplit = value
  comparison.style.setProperty("--split", value + "%")
  for (const label of gaussianLabels) label.hidden = value < 42
  for (const label of gaborLabels) label.hidden = value > 68
  for (const divider of dividers) {
    divider.value = value
    divider.setAttribute("aria-valuetext", `${value}% Gaussian, ${100 - value}% Gabor`)
  }
}

for (const image of comparison.querySelectorAll(".fit-reference, .fit-slider")) {
  image.addEventListener("pointermove", (event) => {
    // Leave drag, touch and keyboard interaction to the native range inputs.
    if (event.pointerType === "touch" || event.buttons) return
    const { left, width } = image.getBoundingClientRect()
    const percent = Math.round(100 * (event.clientX - left) / width)
    showComparison(percent < 2 ? 0 : percent > 98 ? 100 : percent)
  })
}

for (const divider of dividers) {
  divider.addEventListener("input", () => showComparison(divider.valueAsNumber))
}
showComparison(dividers[0].valueAsNumber)
