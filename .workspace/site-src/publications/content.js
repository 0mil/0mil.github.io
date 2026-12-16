const hologramDoi = "10.1364/OL.619733"

export const publications = [
  {
    slug: "holographic-steganography",
    title: "Double-Phase Hologram Steganography using Keyed Gabor Splatting Representations",
    authors: "Jin-Hyeong Park, Yicheng Zhan, Kaan Akşit",
    venue: "Optics Letters, 2026",
    image: {
      type: "image",
      src: "publications/holographic-steganography/static/images/overview-cover.png",
      checkerboardSrc: "publications/holographic-steganography/static/images/method.png",
      alt: "Lighthouse beside its double-phase hologram, with a magnified checkerboard of high (H) and low (L) phase values",
    },
    links: [
      { href: "publications/holographic-steganography/", label: "project page" },
      { href: "files/holographic-steganography-manuscript.pdf", label: "paper" },
      { href: "files/holographic-steganography-supplement.pdf", label: "supplement" },
      { href: "publications/holographic-steganography/#BibTeX", label: "bibtex" },
    ],
    featured: true,
    detail: {
      doi: hologramDoi,
      description: "We embed messages in the parameters of a fitted double-phase hologram and recover them from the saved representation with a shared key.",
      authors: [
        { name: "Jin-Hyeong Park", affiliation: "1", href: "../../" },
        { name: "Yicheng Zhan", affiliation: "2" },
        { name: "Kaan Akşit", affiliation: "2" },
      ],
      affiliations: [
        { id: "1", name: "Independent Researcher" },
        { id: "2", name: "University College London" },
      ],
      summary: "We fit each hologram once. A shared key lets us hide and recover messages in the saved Gabor parameters.",
      highlights: [
        { value: "+2.23 dB", label: "Reconstruction PSNR vs. RoSteALS", context: "100 bits · 200 holograms" },
        { value: "+4.97 dB", label: "Optimized GS vs. GaussianImage", context: "30 s of fitting · 20 holograms · 100 bits" },
        { value: "4,500 / 4,500", label: "Messages recovered after reload", context: "25–1,000 bits · three keys" },
      ],
      comparisonCaption: "Each panel shows the reconstruction above the diagonal and the stored phase below. Insets magnify the decimal point (100 bits, CLIC).",
      steps: [
        { title: "Fit", text: "Separate the hologram’s two interleaved phase maps and fit each with Gabor Splatting (GS)." },
        { title: "Choose the carrier", text: "Small changes in wave amplitude disturb the reconstruction less than comparable changes in anisotropy." },
        { title: "Embed", text: "A key selects primitives in the high-value map. We quantize each log amplitude to an even or odd index to encode one bit." },
        { title: "Decode", text: "The receiver uses the same key to locate the primitives and reads each bit from the index parity." },
      ],
      setup: "We embedded 100 bits in a central 512 × 512 patch and simulated reconstruction at +2.5 mm. We used 50 holograms for carrier selection and 150 for validation.",
      primitives: {
        explanation: "Cosine modulation lets a Gabor primitive capture oriented fringes. Look for the crossing bands in the spectrum and the vertical grooves in the inset.",
        caption: "Both fits use 384,000 parameters per patch. The orange box marks the 48 × 48 detail at +2.5 mm.",
        result: "Before embedding, Gabor reduced mean absolute log-power error at high frequencies (⅓–½ cycles/pixel) on all 30 holograms. The median reduction was 5.39 dB.",
      },
      benchmarkRows: [
        { method: "INRSteg", values: ["24.44", "20.17", "0.325", "0.759"] },
        { method: "GaussianImage-16k", values: ["40.17", "37.89", "0.917", "0.138"] },
        { method: "GaussianImage-24k", values: ["39.78", "37.57", "0.910", "0.143"] },
        { method: "RoSteALS", values: ["40.80", "40.78", "0.973", "0.048"] },
        { method: "Gabor Splatting (Ours)", values: ["45.64", "43.01", "0.974", "0.029"], ours: true },
      ],
      benchmarkNote: "PDA-PSNR measures phase fidelity. The other metrics compare reconstructions. Both PSNR values are in dB.",
      result: "GS improved reconstruction PSNR over RoSteALS on 173 of 200 holograms. The mean gain on the 150 validation holograms was 2.07 dB.",
      payload: {
        title: "Embedding error",
        text: "Most error came from fitting. Across 25–1,000 bits, mean end-to-end PSNR varied by less than 0.001 dB on 100 CLIC images.",
        caption: "The upper plot isolates embedding error. The lower plot includes fitting error. Shading shows 95% intervals.",
      },
      hardware: {
        title: "Optical captures",
        text: "In this scene, the price digits and texture below the sign look similar before and after embedding 100 bits.",
        caption: "Both captures used the same camera settings and a 67 ms exposure.",
      },
      timeBudgetRows: [
        { method: "Optimized GS", values: ["30.003", "43.681", "0 / 2,000"], ours: true },
        { method: "GaussianImage", values: ["30.002", "38.709", "0 / 2,000"] },
      ],
      timing: "With 30 seconds to fit each hologram, optimized GS achieved higher PSNR than GaussianImage on 19 of 20 holograms.",
      recovery: "Recovery remained exact after reordering the primitives. At 100 and 1,000 bits, both keyless detectors we tested scored 0.500 ROC-AUC.",
      bibtex: `@article{10.1364:OL.619733,
  title     = {{Double-Phase Hologram Steganography using Keyed Gabor Splatting Representations}},
  author    = {Park, Jin-Hyeong and Zhan, Yicheng and Ak{\\c{s}}it, Kaan},
  journal   = {Optics Letters},
  year      = {2026},
  publisher = {Optica Publishing Group},
  DOI       = {${hologramDoi}}
}`,
    },
  },
  {
    slug: "drc-3dgs",
    title: "Decoupled Reprojection Consistency for Diagnosing 3D Gaussian Splatting Failures",
    authors: "Jin-Hyeong Park",
    venue: "Eurographics 2026 Poster",
    image: {
      type: "image",
      src: "publications/drc-3dgs/static/images/drc_fig1.png",
      alt: "DRC diagnostic pipeline overview",
    },
    links: [
      { href: "publications/drc-3dgs/", label: "project page" },
      { href: "files/egp20261014_jinpark.pdf", label: "paper" },
      { href: "publications/drc-3dgs/#BibTeX", label: "bibtex" },
    ],
    featured: true,
  },
  {
    title: "Multi-label Naive Bayes Classifier Considering Label Dependence",
    authors: "Hae Cheon Kim, Jin-Hyeong Park, Dae Won Kim, Jaesung Lee",
    venue: "Pattern Recognition Letters, 2020",
    image: {
      type: "journal",
      lines: ["Pattern", "Recognition", "Letters"],
    },
    links: [{ href: "files/paper1.pdf", label: "paper" }],
    featured: false,
  },
  {
    title: "Compact Feature Subset Based Multi-label Music Categorization for Mobile Devices",
    authors: "Jaesung Lee, Wangduk Seo, Jin-Hyeong Park, Dae Won Kim",
    venue: "Multimedia Tools and Applications, 2018",
    image: {
      type: "journal",
      lines: ["Multimedia", "Tools & Applications"],
    },
    links: [{ href: "files/paper2.pdf", label: "paper" }],
    featured: false,
  },
]
