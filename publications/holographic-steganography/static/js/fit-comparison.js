const comparison = document.querySelector(".fit-comparison")
const dividers = comparison.querySelectorAll('input[type="range"]')
const gaussianLabels = comparison.querySelectorAll(".fit-gaussian span")
const gaborLabels = comparison.querySelectorAll(".fit-gabor span")

function showComparison(value) {
  comparison.style.setProperty("--split", value + "%")
  for (const label of gaussianLabels) label.hidden = value < 36
  for (const label of gaborLabels) label.hidden = value > 72
  for (const divider of dividers) {
    divider.value = value
    divider.setAttribute("aria-valuetext", `${value}% Gaussian, ${100 - value}% Gabor`)
  }
}

for (const divider of dividers) {
  divider.addEventListener("input", () => showComparison(divider.valueAsNumber))
}
showComparison(dividers[0].valueAsNumber)
