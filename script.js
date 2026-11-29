(function () {
  const d = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tags = (list) => `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`;

  // Header / hero
  document.title = `${d.name} — Portfolio`;
  $("logo").textContent = d.name;
  $("heroName").textContent = d.name;
  $("heroRole").textContent = d.role;
  $("heroTagline").textContent = d.tagline;
  $("footName").textContent = d.name;
  $("year").textContent = new Date().getFullYear();
  if (d.resumeUrl) {
    document.querySelector(".hero-cta").insertAdjacentHTML(
      "beforeend",
      `<a href="${esc(d.resumeUrl)}" class="btn" target="_blank" rel="noopener">Résumé (PDF)</a>`
    );
  }

  // About
  $("aboutText").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("facts").innerHTML =
    d.facts.map((f) => `<div class="card fact"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join("") +
    (d.resumeUrl ? `<a class="btn primary" href="${esc(d.resumeUrl)}" target="_blank" rel="noopener">Download résumé</a>` : "");

  // Skills
  $("skillsGrid").innerHTML = d.skills
    .map((g) => `<div class="card"><h3>${esc(g.group)}</h3>${tags(g.items)}</div>`)
    .join("");

  // Projects
  $("projectsGrid").innerHTML = d.projects
    .map(
      (p) => `<article class="card project">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        ${tags(p.tags)}
        <div class="links">
          ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
        </div>
      </article>`
    )
    .join("");

  // Education & Experience
  const timeline = (items) => items
    .map(
      (e) => `<li class="card">
        <div class="head"><h3>${esc(e.title)}</h3><span class="period mono">${esc(e.period)}</span></div>
        <p class="org">${esc(e.org)}</p>
        <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </li>`
    )
    .join("");
  $("educationTimeline").innerHTML = timeline(d.education);
  $("timeline").innerHTML = timeline(d.experience);

  // Activities
  $("activitiesGrid").innerHTML = d.activities
    .map(
      (a) => `<div class="card activity">
        <h3>${esc(a.title)}</h3>
        <p class="meta">${esc(a.role)} · ${esc(a.period)}</p>
        ${a.description ? `<p>${esc(a.description)}</p>` : ""}
        ${a.points ? `<ul>${a.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
      </div>`
    )
    .join("");

  // Contact
  const c = d.contact;
  $("contactIntro").textContent = c.intro;
  const socials = [];
  if (c.email) socials.push(`<a class="btn" href="mailto:${esc(c.email)}">✉ ${esc(c.email)}</a>`);
  if (c.github) socials.push(`<a class="btn" href="${esc(c.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);
  if (c.linkedin) socials.push(`<a class="btn" href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
  if (d.resumeUrl) socials.push(`<a class="btn" href="${esc(d.resumeUrl)}" target="_blank" rel="noopener">Résumé (PDF) ↗</a>`);
  $("socials").innerHTML = socials.join("");

  $("contactForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (!c.email) {
      $("formNote").textContent = "Email isn't set up yet — please reach out via GitHub for now.";
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
    $("formNote").textContent = "Opening your email app…";
  });

  // Theme toggle
  $("themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Mobile menu
  const links = $("navLinks");
  $("menuBtn").addEventListener("click", () => {
    const open = links.classList.toggle("open");
    $("menuBtn").setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("open"); });

  // Reveal on scroll + active nav link
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
      }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
