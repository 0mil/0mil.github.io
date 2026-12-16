import { escapeHtml, renderTextParts } from "../shared/lib/html.js"
import {
  renderDocument,
  renderFooter,
  renderHead,
  renderSocialIcons,
  renderThemeToggle,
} from "../shared/templates/shared.js"

// Frame the lighthouse, phase pattern and H/L inset from the paper at thumbnail size.
function renderHologramCover(image) {
  return `<div class="pub-image-container">
                  <svg viewBox="0 0 160 160" width="100%" height="100%" role="img" aria-label="${escapeHtml(image.alt)}" style="border-radius:4px">
                    <svg width="80" height="160" viewBox="4 5 211 422">
                      <image href="${escapeHtml(image.src)}" width="432" height="432"/>
                    </svg>
                    <svg x="80" width="80" height="160" viewBox="255 8 80 160">
                      <image href="${escapeHtml(image.src)}" width="432" height="432"/>
                    </svg>
                    <g fill="none" stroke="#a00" stroke-width="1.6">
                      <circle cx="120" cy="28" r="8"/>
                      <path d="M112.56 30.94 85.58 93.42 M127.44 30.94 154.42 93.42"/>
                    </g>
                    <clipPath id="phase-inset"><circle cx="120" cy="107" r="37"/></clipPath>
                    <g clip-path="url(#phase-inset)">
                      <svg x="83" y="70" width="74" height="74" viewBox="355 105 162 162">
                        <image href="${escapeHtml(image.checkerboardSrc)}" width="893" height="1200"/>
                      </svg>
                    </g>
                    <circle cx="120" cy="107" r="37" fill="none" stroke="white" stroke-width="1.5"/>
                  </svg>
                </div>`
}

function renderResourceLink({ href, label }) {
  const text = label === "bibtex" ? "BibTeX" : label
  return `<a href="${escapeHtml(href)}" class="pub-link" data-resource="${escapeHtml(label)}">${escapeHtml(text)}</a>`
}

function renderCitation({ title, citation }) {
  const { key, ...fields } = citation
  const bibTitle = title.replaceAll("ï", String.raw`{\"i}`)
  const lines = Object.entries({ title: `{${bibTitle}}`, ...fields })
    .map(([name, value]) => `  ${name.padEnd(7)} = {${value}}`)
  const bibtex = `@article{${key},\n${lines.join(",\n")}\n}`
  const id = escapeHtml(key)
  return `<dialog class="citation-dialog" id="${id}" aria-labelledby="${id}-heading">
                    <h4 id="${id}-heading">BibTeX · ${escapeHtml(citation.journal)} (${citation.year})</h4>
                    <pre><code>${escapeHtml(bibtex)}</code></pre>
                    <form method="dialog">
                      <button type="button" data-copy-citation aria-live="polite">Copy BibTeX</button>
                      <a download="${id}.bib" href="data:application/x-bibtex;charset=utf-8,${encodeURIComponent(bibtex + "\n")}">Download .bib</a>
                      <button type="submit">Close</button>
                    </form>
                  </dialog>`
}

function renderPublicationLinks({ links, detail, citation }) {
  const materials = []
  const citations = []
  const identifier = citation?.doi ?? detail?.doi
  if (identifier) {
    const doi = escapeHtml(identifier)
    citations.push(`<a href="https://doi.org/${doi}" class="pub-link" data-resource="doi" aria-label="DOI ${doi}" title="${doi}">DOI <span aria-hidden="true">↗</span></a>`)
  }
  if (citation) {
    citations.push(`<button class="pub-link" type="button" data-resource="bibtex" aria-haspopup="dialog" aria-controls="${escapeHtml(citation.key)}">BibTeX</button>`)
  }
  for (const link of links) {
    const group = link.label === "bibtex" ? citations : materials
    group.push(renderResourceLink(link))
  }
  const renderGroup = (name, items) => items.length
    ? `<div class="pub-link-group" role="group" aria-label="${name}">${items.join(" ")}</div>`
    : ""
  return [
    renderGroup("Research materials", materials),
    renderGroup("Publication record and citation", citations),
  ].filter(Boolean).join("\n                    ")
}

function renderPublicationCard(publication) {
  const imageMarkup =
    publication.image.type === "journal"
      ? `<div class="pub-image-container pub-image-container-text">
                    <div class="pub-journal-card">
                      ${publication.image.lines
                        .map(
                          (line) =>
                            `<span class="pub-journal-line">${escapeHtml(line)}</span>`
                        )
                        .join("\n                      ")}
                    </div>
                  </div>`
      : publication.image.checkerboardSrc
      ? renderHologramCover(publication.image)
      : `<div class="pub-image-container">
                  <div class="img-after"><img src="${escapeHtml(publication.image.src)}" alt="${escapeHtml(publication.image.alt)}"></div>
                  <img src="${escapeHtml(publication.image.src)}" alt="${escapeHtml(publication.title)}">
                </div>`

  return `<article class="pub-card">
                ${imageMarkup}
                <div class="pub-info">
                  <div class="pub-details">
                    <h3 class="pub-title">${escapeHtml(publication.title)}</h3>
                    <p class="pub-authors">${escapeHtml(publication.authors)}</p>
                    <p class="pub-venue">${escapeHtml(publication.venue)}</p>
                  </div>
                  <div class="resource-links pub-links">
                    ${renderPublicationLinks(publication)}
                  </div>${publication.citation ? "\n                  " + renderCitation(publication) : ""}
                </div>
              </article>`
}

function renderProjectCard(project) {
  const detailLink = project.slug
    ? [{ href: `projects/${project.slug}/`, label: "project page" }]
    : []
  const links = [...detailLink, ...(project.cardLinks || [])]

  return `<div class="project-card">
                <div class="pub-image-container">
                  <div class="img-after"><img src="${escapeHtml(project.cardImage.src)}" alt=""></div>
                  <img src="${escapeHtml(project.cardImage.src)}" alt="${escapeHtml(project.cardImage.alt)}">
                </div>
                <div class="project-info">
                  <h4 class="project-title">${escapeHtml(project.title)}</h4>
                  <p class="project-venue">${escapeHtml(project.venue)}</p>
                  <p class="project-desc">${escapeHtml(project.cardDescription)}</p>
                  ${links.length ? `<div class="resource-links project-links">${links.map(renderResourceLink).join(" ")}</div>` : ""}
                </div>
              </div>`
}

function renderExperience(item) {
  return `<div class="news-item">
                <div class="news-text"><div class="experience-organization"><strong>${escapeHtml(item.organization)}</strong></div><div class="experience-role">${escapeHtml(item.role)}${item.supervisor ? `<span class="experience-supervisor"> · ${escapeHtml(item.supervisor)}</span>` : ""}</div>${item.description ? `<div class="experience-description">${escapeHtml(item.description)}</div>` : ""}</div>
                <span class="news-date">${escapeHtml(item.period)}</span>
              </div>`
}

export function renderHomePage({ site, home, publications, projects }) {
  const recentExperience = home.experience.filter((item) => !item.earlier)
  const earlierExperience = home.experience.filter((item) => item.earlier)
  const listedPublications = publications.filter((item) => !item.unlisted)
  const featuredPublications = listedPublications.filter((item) => item.featured)
  const earlierPublications = listedPublications.filter((item) => !item.featured)

  const body = `  <div class="container">
    <header class="header header-minimal">
      <div class="header-right">
        ${renderThemeToggle()}
      </div>
    </header>

    <section class="hero">
      <div class="hero-left">
        <div class="profile-coin" aria-label="${escapeHtml(site.title)} profile image">
          <div class="profile-coin-inner">
            <div class="profile-face profile-face-front">
              <img src="${escapeHtml(site.profileImagePath)}" alt="${escapeHtml(site.title)}" class="profile-image">
            </div>
            <div class="profile-face profile-face-back" aria-hidden="true">
              <img src="${escapeHtml(site.profileImagePath)}" alt="" class="profile-image profile-image-gray">
            </div>
          </div>
        </div>
        <a href="${escapeHtml(site.cvPath)}" class="cv-link">Curriculum Vitae</a>
        ${renderSocialIcons(site)}
      </div>

      <div class="hero-bio">
        <h1 class="hero-name" aria-label="${escapeHtml(site.title)}">${site.title
          .split("")
          .map((char, index) => {
            const text = char === " " ? "&nbsp;" : escapeHtml(char)
            return `<span style="--i:${index}">${text}</span>`
          })
          .join("")}</h1>
        ${home.introParagraphs
          .map((paragraph) => {
            if (Array.isArray(paragraph)) {
              return `        <p>${renderTextParts(paragraph)}</p>`
            }
            return `        <p>${escapeHtml(paragraph)}</p>`
          })
          .join("\n")}
      </div>
    </section>

    <main class="main-content">
      <div class="organic-grid">
        <div class="left-column">
          <section class="section">
            <div class="section-header">
              <div class="section-label">News</div>
            </div>
            <div class="news-list news-list-template">
              ${home.news
                .map(
                  (item) => `<div class="news-item">
                <span class="news-date">${escapeHtml(item.date)}</span>
                <span class="news-text">${renderTextParts(item.parts)}</span>
              </div>`
                )
                .join("\n              ")}
            </div>
          </section>

          <section class="section">
            <div class="cloud-widget-card">
              <iframe
                src="${escapeHtml(home.cloudWidgetSrc)}"
                title="Interactive single cloud widget"
                loading="lazy"
                class="cloud-widget-frame"></iframe>
            </div>
          </section>
        </div>

        <div class="right-column">
          <section class="section">
            <div class="section-header">
              <div class="section-label">Experience</div>
            </div>
            <div class="news-list">
              ${recentExperience.map(renderExperience).join("\n              ")}
              ${earlierExperience.length ? `<div class="pub-collapse" data-pub-collapse>
                <button class="pub-collapse-toggle" type="button" aria-expanded="false" aria-controls="earlier-experience" data-pub-collapse-toggle>
                  <span>Earlier Experience</span>
                  <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                </button>
                <div class="pub-collapse-panel" id="earlier-experience" hidden data-pub-collapse-panel>
                  <div class="news-list">
                    ${earlierExperience.map(renderExperience).join("\n                    ")}
                  </div>
                </div>
              </div>` : ""}
            </div>
          </section>

          <section class="section" id="publications">
            <div class="section-header">
              <div class="section-label">Publications</div>
            </div>
            <div class="pub-list">
              ${featuredPublications.map(renderPublicationCard).join("\n              ")}

              <div class="pub-collapse" data-pub-collapse>
                <button class="pub-collapse-toggle" type="button" aria-expanded="false" data-pub-collapse-toggle>
                  <span>Earlier Publications</span>
                  <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="pub-collapse-panel" hidden data-pub-collapse-panel>
                  ${earlierPublications.map(renderPublicationCard).join("\n                  ")}
                </div>
              </div>
            </div>
          </section>

          <section class="section" id="projects">
            <div class="section-header">
              <div class="section-label">Projects</div>
            </div>
            <div class="project-grid">
              ${projects.map(renderProjectCard).join("\n              ")}
            </div>
          </section>

          <section class="section">
            <div class="section-header">
              <div class="section-label">Miscellany</div>
            </div>
            <p class="miscellany-copy">${escapeHtml(home.miscellany.copy)}</p>
            <div class="miscellany-links">
              <a href="${escapeHtml(home.miscellany.link.href)}" class="pub-link">${escapeHtml(home.miscellany.link.label)}</a>
            </div>
          </section>
        </div>
      </div>
    </main>
  </div>

  ${renderFooter({ text: site.title })} 

  <script src="assets/main.js?v=citations"></script>`

  return renderDocument({
    head: renderHead({
      site,
      pageTitle: site.title,
      description: site.description,
      toRoot: "",
    }),
    body,
    bodyTheme: "light",
  })
}

