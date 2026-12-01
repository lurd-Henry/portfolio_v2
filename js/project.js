
const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

const project = projects.find(item => item.id === projectId);

const projectContainer = document.querySelector("#project-content");

if (!projectContainer) {
  console.error("Project content container not found.");
} else if (!project) {

  projectContainer.innerHTML = `
    <section class="empty-project">
      <h1>Project not found.</h1>
      <p>The project you're looking for doesn't exist or may have been moved.</p>
      <a href="projects.html" class="button">Back to projects</a>
    </section>
  `;

} else {

  const screenshotMarkup = (project.screenshots || [])
    .map((image, index) => `
      <div class="case-shot ${index === 0 ? "large" : ""}" data-reveal="up">
        <img
          src="${image}"
          alt="${project.title} project screenshot ${index + 1}"
          loading="lazy"
        >
      </div>
    `)
    .join("");

  const stackMarkup = (project.stack || [])
    .map(item => `<span class="stack-tag">${item}</span>`)
    .join("");

  const featureMarkup = (project.features || [])
    .map(feature => `<li>${feature}</li>`)
    .join("");

  const nextProject = projects[
    (projects.findIndex(item => item.id === project.id) + 1) % projects.length
  ];

  projectContainer.innerHTML = `

    <section class="case-hero">

      <div class="case-title-grid">

        <div>
          <span class="eyebrow">${project.type}</span>

          <h1>${project.title}</h1>

          <p>${project.description}</p>
        </div>

        <div class="case-meta">

          <div>
            <span>My role</span>
            <strong>${project.role}</strong>
          </div>

          <div>
            <span>Year</span>
            <strong>${project.year}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong>${project.status}</strong>
          </div>

        </div>

      </div>

      <div class="case-image" data-reveal="scale">
        <img
          src="${project.cover}"
          alt="${project.title} cover"
        >
      </div>

    </section>


    <section class="case-content section-padding">

      <div class="case-body">

        <div>
          <span class="eyebrow">The project</span>
          <h2>Overview</h2>
        </div>

        <div>
          <p>${project.overview}</p>

          <h3>Key features</h3>

          <ul class="feature-list">
            ${featureMarkup}
          </ul>
        </div>

      </div>


      <div class="case-stack" data-reveal="up">

        <span class="eyebrow">Tools & technologies</span>

        <div class="stack-list">
          ${stackMarkup}
        </div>

      </div>

    </section>


    <section class="case-gallery section-padding">

      <div class="section-intro" data-reveal="up">
        <span class="eyebrow">Behind the build</span>
        <h2>Project snapshots.</h2>
      </div>

      <div class="case-gallery-grid">
        ${screenshotMarkup}
      </div>

    </section>


    <section class="project-links section-padding">

      <div class="project-link-actions">

        ${project.live ? `
          <a
            href="${project.live}"
            class="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            View live project ↗
          </a>
        ` : ""}

        ${project.github ? `
          <a
            href="${project.github}"
            class="button button-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            View source code ↗
          </a>
        ` : ""}

      </div>

    </section>


    <section class="next-project">

      <div class="next-inner" data-reveal="up">

        <span class="eyebrow">Keep exploring</span>

        <h2>Next project</h2>

        <a href="project.html?id=${nextProject.id}">
          ${nextProject.title} ↗
        </a>

      </div>

    </section>

  `;

  document.title = `${project.title} | Henry`;
}


/* =========================================
   LIGHT IMAGE ERROR HANDLING
========================================= */

document.querySelectorAll("#project-content img").forEach(img => {

  img.addEventListener("error", () => {
    img.style.display = "none";
    console.warn("Image could not be loaded:", img.src);
  });

});
