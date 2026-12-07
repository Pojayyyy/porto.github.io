(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  // User explicitly requested full animations & continuous marquee motion
  const disableMotion = false;

  // ---------- 1. POPULATE DYNAMIC CONTENT FROM PORTFOLIO_DATA ----------
  function populateProfile() {
    if (!data) return;
    const p = data.profile;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value !== undefined) el.textContent = value;
    };

    setText("preloader-brand", p.name.toUpperCase());
    setText("preloader-initials", p.initials);
    setText("nav-initials", p.initials);
    setText("nav-name", p.name);
    setText("mobile-nav-initials", p.initials);
    setText("mobile-nav-name", p.name);
    setText("hero-eyebrow", p.roleEyebrow);
    setText("hero-subtext", p.heroSubtext);
    setText("about-summary", p.aboutSummary);
    setText("about-narrative", p.aboutNarrative);
    setText("stat-gpa", p.gpa);
    setText("stat-projects", p.projectCount);
    setText("contact-email-display", p.email);
    setText("mobile-email-hint", p.email);
    setText(
      "footer-copy",
      `\u00A9 ${new Date().getFullYear()} ${p.name}. Mahasiswa Sistem Informasi.`,
    );

    const headlineEl = document.getElementById("hero-headline");
    if (headlineEl && p.heroHeadline) headlineEl.innerHTML = p.heroHeadline;

    const heroImg = document.getElementById("hero-image");
    if (heroImg && p.heroImage) heroImg.src = p.heroImage;

    // Lanyard ID Card fields
    setText("lanyard-initials", p.initials);
    setText("lanyard-name", p.name);
    setText("lanyard-role", p.roleEyebrow);
    setText("lanyard-city", p.city);
    setText("lanyard-university", p.university);
    setText("lanyard-gpa", p.gpa);
    setText("lanyard-projects", p.projectCount);
    setText("lanyard-email", p.email);
  }

  function renderTechMarquee() {
    const track = document.getElementById("tech-marquee");
    if (!track || !data?.techLogos) return;

    const makeLogos = () =>
      data.techLogos
        .map(
          (logo) => `
          <div class="shrink-0 flex items-center justify-center px-2" title="${logo.name}">
            <img
              src="https://cdn.simpleicons.org/${logo.slug}/334155"
              alt="${logo.name}"
              width="28"
              height="28"
              loading="lazy"
              class="h-7 w-7 object-contain opacity-70 hover:opacity-100 dark:brightness-0 dark:invert transition-opacity"
            />
          </div>`,
        )
        .join("");

    // Repeat enough times per half so even 4-5 logos fill ultrawide screens seamlessly
    const repeatPerGroup = Math.max(2, Math.ceil(14 / Math.max(1, data.techLogos.length)));
    const groupMarkup = `
      <div class="marquee-group flex items-center gap-10 sm:gap-16 pr-10 sm:pr-16 shrink-0">
        ${makeLogos().repeat(repeatPerGroup)}
      </div>`;

    track.innerHTML = groupMarkup + groupMarkup;
  }

  function renderCompetencies() {
    const grid = document.getElementById("competency-grid");
    if (!grid || !data?.competencies) return;

    grid.innerHTML = data.competencies
      .map(
        (item) => `
        <div class="space-y-2.5">
          <div class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <i class="ph ${item.icon} text-xl" aria-hidden="true"></i>
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">${item.title}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${item.desc}</p>
        </div>`,
      )
      .join("");
  }

  // ---------- 2. PROJECTS FILTER & CASE STUDY MODAL ----------
  let activeCategory = "Semua";

  function renderProjectFilters() {
    const container = document.getElementById("project-filters");
    if (!container || !data?.projects) return;

    const categories = [
      "Semua",
      ...new Set(data.projects.map((p) => p.category)),
    ];
    container.innerHTML = categories
      .map((cat) => {
        const isActive = cat === activeCategory;
        return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          data-filter="${cat}"
          class="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors active:scale-[0.98] ${
            isActive
              ? "bg-blue-600 text-white"
              : "bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-slate-700"
          }"
        >
          ${cat}
        </button>`;
      })
      .join("");

    container.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter");
        renderProjectFilters();
        renderProjects(true);
      });
    });
  }

  function renderProjects(animateFilter = false) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !data?.projects) return;

    const list =
      activeCategory === "Semua"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="md:col-span-2 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p class="text-slate-600 dark:text-slate-400">Belum ada proyek pada kategori ini.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (proj) => `
        <article
          data-project-card="${proj.id}"
          class="project-card spotlight-card group cursor-pointer rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-colors hover:border-blue-600/40 dark:hover:border-blue-500/40"
        >
          <div>
            <div class="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src="${proj.image}"
                alt="Pratinjau ${proj.title}"
                width="1200"
                height="760"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>

            <div class="p-5 sm:p-7 space-y-2.5 sm:space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span class="text-blue-600 dark:text-blue-400 font-semibold">${proj.category}</span>
                <span>${proj.period}</span>
              </div>

              <h3 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                ${proj.title}
              </h3>

              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                ${proj.summary}
              </p>
            </div>
          </div>

          <div class="px-5 sm:px-7 pb-5 sm:pb-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80">
            <div class="flex flex-wrap gap-1.5">
              ${proj.stack
                .slice(0, 3)
                .map(
                  (tech) =>
                    `<span class="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${tech}</span>`,
                )
                .join("")}
            </div>

            <button
              type="button"
              data-project-id="${proj.id}"
              class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 -mr-1 rounded-full bg-blue-50/80 dark:bg-blue-500/10 sm:bg-transparent sm:dark:bg-transparent text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Detail</span>
              <i class="ph ph-arrow-up-right text-base" aria-hidden="true"></i>
            </button>
          </div>
        </article>`,
      )
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectModal(btn.getAttribute("data-project-id"));
      });
    });

    grid.querySelectorAll("[data-project-card]").forEach((cardEl) => {
      cardEl.addEventListener("click", () =>
        openProjectModal(cardEl.getAttribute("data-project-card")),
      );
    });

    if (animateFilter && !disableMotion && window.gsap) {
      gsap.fromTo(
        grid.querySelectorAll(".project-card"),
        { opacity: 0, y: 24, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      attachCardInteractions();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    } else if (!animateFilter) {
      attachCardInteractions();
    }
  }

  function attachCardInteractions() {
    if (!window.matchMedia("(pointer: fine)").matches || !window.gsap) return;

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.interactiveBound) return;
      card.dataset.interactiveBound = "1";

      const isProject = card.classList.contains("project-card");
      const rxTo = isProject
        ? gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power2.out" })
        : null;
      const ryTo = isProject
        ? gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power2.out" })
        : null;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        if (isProject && rxTo && ryTo) {
          const normX = (x / rect.width - 0.5) * 2;
          const normY = (y / rect.height - 0.5) * 2;
          gsap.set(card, { transformPerspective: 900 });
          rxTo(-normY * 2.2);
          ryTo(normX * 2.2);
        }
      });

      card.addEventListener("mouseleave", () => {
        if (isProject && rxTo && ryTo) {
          rxTo(0);
          ryTo(0);
        }
      });
    });
  }

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    const backdrop = document.getElementById("project-modal-backdrop");
    const card = document.getElementById("project-modal-card");
    if (!proj || !modal) return;

    lastFocusedEl = document.activeElement;

    document.getElementById("modal-project-category").textContent =
      proj.category;
    document.getElementById("modal-project-title").textContent = proj.title;
    const img = document.getElementById("modal-project-img");
    img.src = proj.image;
    img.alt = `Pratinjau ${proj.title}`;
    document.getElementById("modal-project-role").textContent = proj.role;
    document.getElementById("modal-project-period").textContent = proj.period;
    document.getElementById("modal-project-problem").textContent = proj.problem;

    document.getElementById("modal-project-highlights").innerHTML =
      proj.highlights
        .map(
          (h) => `
        <li class="flex items-start gap-2.5">
          <i class="ph ph-check-circle text-blue-600 dark:text-blue-400 text-lg shrink-0 mt-0.5" aria-hidden="true"></i>
          <span>${h}</span>
        </li>`,
        )
        .join("");

    document.getElementById("modal-project-stack").innerHTML = proj.stack
      .map(
        (tech) =>
          `<span class="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">${tech}</span>`,
      )
      .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (window.lenis) window.lenis.stop();
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      card.classList.remove("scale-95", "opacity-0");
    });

    document.getElementById("close-project-modal").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    const backdrop = document.getElementById("project-modal-backdrop");
    const card = document.getElementById("project-modal-card");
    if (!modal || modal.classList.contains("hidden")) return;

    backdrop.classList.add("opacity-0");
    card.classList.add("scale-95", "opacity-0");

    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
      if (window.lenis) window.lenis.start();
      if (lastFocusedEl) lastFocusedEl.focus();
    }, 180);
  }

  // ---------- 3. COLLEGE JOURNEY TIMELINE ----------
  function renderCollegeJourney() {
    const list = document.getElementById("journey-list");
    if (!list || !data?.collegeJourney) return;

    list.innerHTML = data.collegeJourney
      .map((item, idx) => {
        const isLeft = idx % 2 === 0;
        const badgeStyle = item.current
          ? "bg-blue-600 text-white"
          : "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400";

        return `
        <div class="journey-item relative pl-9 sm:pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center" data-side="${isLeft ? "left" : "right"}">
          <!-- Timeline Node Dot -->
          <span
            class="journey-node absolute left-[5px] sm:left-[9px] md:left-1/2 md:-translate-x-1/2 top-6 sm:top-7 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full border-[3px] border-slate-50 dark:border-[#090d16] ${item.current ? "bg-blue-500 ring-4 ring-blue-500/25" : "bg-blue-600 dark:bg-blue-500"} z-10"
            aria-hidden="true"
          ></span>

          <!-- Milestone Card -->
          <article
            class="journey-card spotlight-card rounded-2xl p-5 sm:p-7 bg-white dark:bg-[#0d1322] border ${item.current ? "border-blue-600/50 dark:border-blue-500/50" : "border-slate-200 dark:border-slate-800"} space-y-3 sm:space-y-3.5 ${isLeft ? "md:col-start-1" : "md:col-start-2"}"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-mono font-semibold ${badgeStyle}">
                ${item.semester}
              </span>
              <span class="text-xs font-mono text-slate-500 dark:text-slate-400">
                ${item.period}
              </span>
            </div>

            <h3 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              ${item.title}
            </h3>

            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              ${item.summary}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              ${item.highlights
                .map(
                  (tag) =>
                    `<span class="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${tag}</span>`
                )
                .join("")}
            </div>
          </article>
        </div>`;
      })
      .join("");
  }

  // ---------- 4. EXPERIENCE & EDUCATION TABS ----------
  function renderExperienceTab(tabName) {
    const panel = document.getElementById("experience-panel");
    const items = tabName === "education" ? data.education : data.experience;
    if (!panel || !items) return;

    panel.innerHTML = items
      .map(
        (item) => `
        <article class="rounded-2xl p-5 sm:p-7 bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-3.5 sm:space-y-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${item.title}</h3>
            <span class="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold whitespace-nowrap">${item.period}</span>
          </div>
          <p class="text-sm font-medium text-slate-500 dark:text-slate-400">${item.org}</p>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            ${item.points
              .map(
                (pt) => `
                <li class="flex items-start gap-2.5">
                  <i class="ph ph-caret-right text-blue-600 dark:text-blue-400 shrink-0 mt-1" aria-hidden="true"></i>
                  <span>${pt}</span>
                </li>`,
              )
              .join("")}
          </ul>
        </article>`,
      )
      .join("");
  }

  function setupExperienceTabs() {
    const buttons = document.querySelectorAll(".exp-tab-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-exp-tab");
        buttons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-selected", String(active));
          b.className = active
            ? "exp-tab-btn min-h-[44px] inline-flex items-center justify-center text-center px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold leading-tight sm:whitespace-nowrap bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm transition-colors"
            : "exp-tab-btn min-h-[44px] inline-flex items-center justify-center text-center px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold leading-tight sm:whitespace-nowrap text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors";
        });
        renderExperienceTab(target);
        if (!disableMotion && window.gsap) {
          gsap.fromTo(
            "#experience-panel > article",
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.06,
              ease: "power2.out",
            },
          );
        }
      });
    });
  }

  // ---------- 4. ATS CV PREVIEW MODAL ----------
  function populateCVSheet() {
    const sheet = document.getElementById("cv-sheet");
    if (!sheet || !data) return;
    const p = data.profile;

    sheet.innerHTML = `
      <header class="border-b border-slate-300 pb-4">
        <h1 class="text-2xl font-extrabold text-slate-900">${p.name}</h1>
        <p class="text-sm text-slate-700 mt-1">${p.roleEyebrow} | ${p.university}</p>
        <p class="text-xs text-slate-600 mt-1">${p.city} | ${p.email} | ${p.phone}</p>
      </header>

      <section>
        <h2 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1.5">Ringkasan Profil</h2>
        <p class="text-slate-700">${[p.aboutSummary, p.aboutNarrative].filter(Boolean).join(" ")}</p>
      </section>

      <section>
        <h2 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Pendidikan &amp; Sertifikasi</h2>
        <div class="space-y-3">
          ${data.education
            .map(
              (edu) => `
              <div>
                <div class="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 font-semibold text-slate-900">
                  <span>${edu.title} - ${edu.org}</span>
                  <span class="text-xs font-mono text-slate-600 shrink-0">${edu.period}</span>
                </div>
                <ul class="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                  ${edu.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>`,
            )
            .join("")}
        </div>
      </section>

      <section>
        <h2 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Proyek Pilihan</h2>
        <div class="space-y-3">
          ${data.projects
            .slice(0, 3)
            .map(
              (proj) => `
              <div>
                <div class="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 font-semibold text-slate-900">
                  <span>${proj.title} (${proj.role})</span>
                  <span class="text-xs font-mono text-slate-600 shrink-0">${proj.period}</span>
                </div>
                <p class="text-xs text-slate-700 mt-0.5">${proj.summary} Stack: ${proj.stack.join(", ")}.</p>
              </div>`,
            )
            .join("")}
        </div>
      </section>

      <section>
        <h2 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Pengalaman &amp; Organisasi</h2>
        <div class="space-y-3">
          ${data.experience
            .slice(0, 3)
            .map(
              (exp) => `
              <div>
                <div class="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 font-semibold text-slate-900">
                  <span>${exp.title} - ${exp.org}</span>
                  <span class="text-xs font-mono text-slate-600 shrink-0">${exp.period}</span>
                </div>
                <ul class="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                  ${exp.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>`,
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function setupCVModal() {
    const modal = document.getElementById("cv-modal");
    const closeBtn = document.getElementById("close-cv-modal");
    const backdrop = document.getElementById("cv-modal-backdrop");
    const printBtn = document.getElementById("print-cv-btn");

    const openCV = () => {
      closeMobileMenu();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      if (window.lenis) window.lenis.stop();
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const closeCV = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
      if (window.lenis) window.lenis.start();
    };

    document.querySelectorAll("[data-open-cv]").forEach((btn) => {
      btn.addEventListener("click", openCV);
    });
    closeBtn?.addEventListener("click", closeCV);
    backdrop?.addEventListener("click", closeCV);
    printBtn?.addEventListener("click", () => window.print());

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeCV();
        closeMobileMenu();
      }
    });
  }

  // ---------- 5. SOCIALS, MOBILE DRAWER & CONTACT ----------
  function renderSocialLinks() {
    const container = document.getElementById("social-links");
    if (!container || !data?.socials) return;

    container.innerHTML = data.socials
      .map(
        (s) => `
        <a
          href="${s.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <i class="ph ${s.icon} text-lg" aria-hidden="true"></i>
          <span>${s.label}</span>
        </a>`,
      )
      .join("");
  }

  let isMobileMenuOpen = false;

  function openMobileMenu() {
    const panel = document.getElementById("mobile-menu-panel");
    const btn = document.getElementById("mobile-menu-btn");
    const icon = document.getElementById("mobile-menu-icon");
    if (!panel || isMobileMenuOpen) return;

    isMobileMenuOpen = true;
    btn?.setAttribute("aria-expanded", "true");
    btn?.setAttribute("aria-label", "Tutup menu navigasi");
    icon?.classList.replace("ph-list", "ph-x");

    panel.classList.remove("hidden");
    panel.classList.add("flex");
    panel.setAttribute("aria-hidden", "false");

    if (window.gsap) {
      gsap.killTweensOf([panel, icon, "#mobile-menu-panel .mobile-pill-item"]);
      gsap.to(icon, { rotation: 90, duration: 0.25, ease: "power2.out" });
      gsap.fromTo(
        panel,
        { opacity: 0, y: -10, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      gsap.fromTo(
        panel.querySelectorAll(".mobile-pill-item"),
        { opacity: 0, y: -6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.035,
          delay: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    } else {
      panel.style.opacity = "1";
    }
  }

  function closeMobileMenu() {
    const panel = document.getElementById("mobile-menu-panel");
    const btn = document.getElementById("mobile-menu-btn");
    const icon = document.getElementById("mobile-menu-icon");
    if (!panel || !isMobileMenuOpen) return;

    isMobileMenuOpen = false;
    btn?.setAttribute("aria-expanded", "false");
    btn?.setAttribute("aria-label", "Buka menu navigasi");
    panel.setAttribute("aria-hidden", "true");
    icon?.classList.replace("ph-x", "ph-list");

    if (window.gsap) {
      gsap.killTweensOf([panel, icon, "#mobile-menu-panel .mobile-pill-item"]);
      gsap.to(icon, { rotation: 0, duration: 0.22, ease: "power2.out" });
      gsap.to(panel, {
        opacity: 0,
        y: -8,
        scale: 0.98,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (!isMobileMenuOpen) {
            panel.classList.add("hidden");
            panel.classList.remove("flex");
            gsap.set(panel, { clearProps: "all" });
          }
        },
      });
    } else {
      panel.classList.add("hidden");
      panel.classList.remove("flex");
    }
  }

  function setupMobileDrawer() {
    const btn = document.getElementById("mobile-menu-btn");
    const wrap = document.getElementById("mobile-pill-wrap");

    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isMobileMenuOpen) closeMobileMenu();
      else openMobileMenu();
    });

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (e) => {
      if (isMobileMenuOpen && wrap && !wrap.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("translate-y-6", "opacity-0");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("translate-y-6", "opacity-0");
    }, 2600);
  }

  function setupContactActions() {
    const form = document.getElementById("contact-form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("sender-name");
      const emailInput = document.getElementById("sender-email");
      const subjectInput = document.getElementById("sender-subject");
      const msgInput = document.getElementById("sender-message");

      const errors = {
        name:
          nameInput.value.trim().length < 2
            ? "Mohon isi nama lengkap Anda."
            : "",
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())
          ? "Format alamat email belum valid."
          : "",
        subject:
          subjectInput.value.trim().length < 3
            ? "Tuliskan topik diskusi singkat."
            : "",
        message:
          msgInput.value.trim().length < 10 ? "Pesan minimal 10 karakter." : "",
      };

      let hasError = false;
      Object.entries(errors).forEach(([key, msg]) => {
        const errEl = document.getElementById(`error-${key}`);
        if (!errEl) return;
        if (msg) {
          errEl.textContent = msg;
          errEl.classList.remove("hidden");
          hasError = true;
        } else {
          errEl.textContent = "";
          errEl.classList.add("hidden");
        }
      });

      if (hasError) return;

      const submitBtn = document.getElementById("contact-submit-btn");
      const submitLabel = document.getElementById("submit-label");
      const feedback = document.getElementById("form-feedback");

      submitBtn.disabled = true;
      submitLabel.textContent = "Menyiapkan...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitLabel.textContent = "Chat via WhatsApp";
        feedback.textContent = "Mengarahkan ke chat WhatsApp...";
        feedback.className =
          "text-sm font-medium text-emerald-600 dark:text-emerald-400";
        feedback.classList.remove("hidden");
        showToast("Membuka WhatsApp dengan pesan Anda.");

        const rawNumber = String(
          data?.profile?.whatsapp || data?.profile?.phone || "6281284731920",
        ).replace(/[^0-9]/g, "");
        const waNumber = rawNumber.startsWith("0")
          ? `62${rawNumber.slice(1)}`
          : rawNumber;

        const waMessage = [
          `Halo ${data?.profile?.name || ""},`,
          "",
          `Nama: ${nameInput.value.trim()}`,
          `Email: ${emailInput.value.trim()}`,
          `Topik: ${subjectInput.value.trim()}`,
          "",
          "Pesan:",
          msgInput.value.trim(),
        ].join("\n");

        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
        const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
          window.location.href = waUrl;
        }
        form.reset();
      }, 450);
    });
  }

  // ---------- 6. PRELOADER, LENIS SMOOTH SCROLL & GSAP CHOREOGRAPHY ----------
  function initSmoothScrollAndAnimations() {
    const marqueeTrack = document.getElementById("tech-marquee");

    if (disableMotion || !window.gsap || !window.ScrollTrigger) {
      document.documentElement.classList.remove("is-loading");
      marqueeTrack?.classList.add("css-marquee");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis synced with GSAP Ticker (Zero window scroll event listeners!)
    if (window.Lenis) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      window.lenis = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);

      // Anchor links smooth scroll via Lenis
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          const targetId = anchor.getAttribute("href");
          if (!targetId || targetId === "#") return;
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -64 });
          }
        });
      });
    }

    // Kinetic GSAP Marquee with smooth hover slow-mo & scroll velocity reaction
    if (marqueeTrack) {
      const marqueeTween = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 24,
        ease: "none",
        repeat: -1,
      });

      const marqueeWrap = marqueeTrack.closest(".marquee-container");
      marqueeWrap?.addEventListener("mouseenter", () => {
        gsap.to(marqueeTween, {
          timeScale: 0.15,
          duration: 0.4,
          ease: "power2.out",
        });
      });
      marqueeWrap?.addEventListener("mouseleave", () => {
        gsap.to(marqueeTween, {
          timeScale: 1,
          duration: 0.5,
          ease: "power2.out",
        });
      });

      ScrollTrigger.create({
        trigger: marqueeWrap,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const vel = Math.min(Math.abs(self.getVelocity()) / 900, 1.8);
          if (vel > 0.1) {
            gsap.to(marqueeTween, {
              timeScale: 1 + vel,
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(marqueeTween, {
                  timeScale: 1,
                  duration: 0.8,
                  ease: "power2.out",
                });
              },
            });
          }
        },
      });
    }

    // Header glass state toggle via ScrollTrigger
    const header = document.getElementById("site-header");
    ScrollTrigger.create({
      trigger: "#hero",
      start: "top -32",
      onEnter: () => header?.classList.add("header-scrolled"),
      onLeaveBack: () => header?.classList.remove("header-scrolled"),
    });

    // Staggered Scroll Reveals for sections
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 34,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    });

    // Staggered Competency Cards
    gsap.from("#competency-grid > div", {
      opacity: 0,
      y: 22,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#competency-grid",
        start: "top 85%",
        once: true,
      },
    });

    // Staggered Project Cards
    gsap.from("#projects-grid .project-card", {
      opacity: 0,
      y: 34,
      scale: 0.97,
      duration: 0.75,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#projects-grid",
        start: "top 84%",
        once: true,
      },
    });

    // College Journey Scroll-Drawn Spine & Alternating Milestone Reveals
    const journeyProgress = document.getElementById("journey-progress");
    const journeyTimeline = document.getElementById("journey-timeline");
    if (journeyProgress && journeyTimeline) {
      gsap.to(journeyProgress, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: journeyTimeline,
          start: "top 68%",
          end: "bottom 75%",
          scrub: 0.4,
        },
      });
    }

    const isDesktopTimeline = window.matchMedia("(min-width: 768px)").matches;
    gsap.utils.toArray(".journey-item").forEach((row) => {
      const card = row.querySelector(".journey-card");
      const node = row.querySelector(".journey-node");
      const side = row.getAttribute("data-side");
      const xOffset = isDesktopTimeline ? (side === "left" ? -30 : 30) : 0;

      if (node) {
        gsap.from(node, {
          scale: 0,
          duration: 0.45,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });
      }

      if (card) {
        gsap.from(card, {
          opacity: 0,
          x: xOffset,
          y: isDesktopTimeline ? 14 : 24,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });
      }
    });

    // Stat Count-Up Animation in Tentang Section
    const gpaEl = document.getElementById("stat-gpa");
    const projEl = document.getElementById("stat-projects");
    const targetGpa = parseFloat(data?.profile?.gpa || "3.86") || 3.86;
    const targetProjects =
      parseInt(data?.profile?.projectCount || "8", 10) || 8;
    const projSuffix = String(data?.profile?.projectCount || "8+").replace(
      /[0-9]/g,
      "",
    );

    if (gpaEl && projEl) {
      const counters = { gpa: 0, proj: 0 };
      ScrollTrigger.create({
        trigger: gpaEl,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(counters, {
            gpa: targetGpa,
            proj: targetProjects,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              gpaEl.textContent = counters.gpa.toFixed(2);
              projEl.textContent = `${Math.round(counters.proj)}${projSuffix}`;
            },
          });
        },
      });
    }

    // Magnetic micro-physics for primary CTAs & Hero 3D visual tilt on fine pointer devices
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", {
          duration: 0.35,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(el, "y", {
          duration: 0.35,
          ease: "power3.out",
        });
        el.addEventListener("mousemove", (e) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          xTo(dx);
          yTo(dy);
        });
        el.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
        });
      });
    }
  }

  let lanyardImpulse = null;

  function setupHeroLanyard() {
    const stage = document.getElementById("hero-lanyard-stage");
    const card = document.getElementById("hero-visual-frame");
    const flipper = document.getElementById("lanyard-card-flipper");
    const strapLeft = document.getElementById("lanyard-strap-left");
    const strapLeftAccent = document.getElementById("lanyard-strap-left-accent");
    const strapRight = document.getElementById("lanyard-strap-right");
    const strapRightAccent = document.getElementById("lanyard-strap-right-accent");
    const clasp = document.getElementById("lanyard-clasp");
    const heroSection = document.getElementById("hero");
    const heroImg = document.getElementById("hero-image");

    if (!stage || !card || !strapLeft || !strapRight || !clasp) return;

    const svgWidth = 352;
    const anchorX = 176;
    const anchorY = 10;
    const slotOffsetY = 22;

    const state = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      vAngle: 0,
      tiltX: 0,
      tiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      isDragging: false,
      pointerId: null,
      startPointerX: 0,
      startPointerY: 0,
      startCardX: 0,
      startCardY: 0,
      lastPointerX: 0,
      isFlipped: false,
      time: 0,
    };

    lanyardImpulse = (vxBoost = 0, angleBoost = 0) => {
      state.vx += vxBoost;
      state.vAngle += angleBoost;
    };

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    function updateStrapGeometry() {
      const stageWidth = stage.clientWidth || svgWidth;
      const svgScale = svgWidth / stageWidth;
      const baseHookY = (card.offsetTop + slotOffsetY) * svgScale;

      const hookX = anchorX + state.x * svgScale;
      const hookY = baseHookY + state.y * svgScale;

      const dx = hookX - anchorX;
      const dy = Math.max(36, hookY - anchorY);
      const strapAngle = -Math.atan2(dx, dy) * (180 / Math.PI);
      const claspAngle = strapAngle * 0.72 + state.angle * 0.28;
      const claspRad = (claspAngle * Math.PI) / 180;

      // Clasp ring sits at local (0, 12); rotate around local (0, 12) so bottom hook stays in slot
      const ringLocalY = 12;
      const claspPivotX = hookX + Math.sin(claspRad) * ringLocalY;
      const claspPivotY = hookY - Math.cos(claspRad) * ringLocalY;

      clasp.setAttribute(
        "transform",
        `translate(${claspPivotX.toFixed(2)}, ${claspPivotY.toFixed(2)}) rotate(${claspAngle.toFixed(2)})`,
      );

      // Attachment points on top of the metal clamp (local y = -12)
      const topLocalY = -12;
      const clampTopX = claspPivotX - Math.sin(claspRad) * topLocalY;
      const clampTopY = claspPivotY + Math.cos(claspRad) * topLocalY;
      const cosA = Math.cos(claspRad);
      const sinA = Math.sin(claspRad);

      const leftEndX = clampTopX - 6 * cosA;
      const leftEndY = clampTopY - 6 * sinA;
      const rightEndX = clampTopX + 6 * cosA;
      const rightEndY = clampTopY + 6 * sinA;

      const leftStartX = anchorX - 14;
      const rightStartX = anchorX + 14;

      const lagX = clamp(-state.vx * 0.85, -22, 22);
      const slack = clamp((baseHookY - hookY) * 0.18, -8, 12);

      const leftCtrlX = (leftStartX + leftEndX) * 0.5 - 3 + lagX - slack * 0.3;
      const leftCtrlY = (anchorY + leftEndY) * 0.5 + 4 + slack;
      const rightCtrlX =
        (rightStartX + rightEndX) * 0.5 + 3 + lagX + slack * 0.3;
      const rightCtrlY = (anchorY + rightEndY) * 0.5 + 4 + slack;

      const leftPath = `M ${leftStartX} ${anchorY} Q ${leftCtrlX.toFixed(2)} ${leftCtrlY.toFixed(2)} ${leftEndX.toFixed(2)} ${leftEndY.toFixed(2)}`;
      const rightPath = `M ${rightStartX} ${anchorY} Q ${rightCtrlX.toFixed(2)} ${rightCtrlY.toFixed(2)} ${rightEndX.toFixed(2)} ${rightEndY.toFixed(2)}`;

      strapLeft.setAttribute("d", leftPath);
      if (strapLeftAccent) strapLeftAccent.setAttribute("d", leftPath);
      strapRight.setAttribute("d", rightPath);
      if (strapRightAccent) strapRightAccent.setAttribute("d", rightPath);
    }

    function stepPhysics(deltaSeconds) {
      const dt = Math.min(deltaSeconds || 1 / 60, 0.04) * 60;
      state.time += 0.016 * dt;

      if (!state.isDragging) {
        // Spring return toward rest anchor
        const ax = -state.x * 0.088;
        const ay = -state.y * 0.11;
        state.vx = (state.vx + ax * dt) * Math.pow(0.84, dt);
        state.vy = (state.vy + ay * dt) * Math.pow(0.82, dt);
        state.x += state.vx * dt;
        state.y += state.vy * dt;

        // Subtle organic breeze sway + pendulum restoring torque
        const breezeAngle = Math.sin(state.time * 1.15) * 1.35;
        const targetAngle = breezeAngle - state.x * 0.14 - state.vx * 0.35;
        const aTorque = (targetAngle - state.angle) * 0.068;
        state.vAngle = (state.vAngle + aTorque * dt) * Math.pow(0.89, dt);
        state.angle += state.vAngle * dt;
      } else {
        const targetDragAngle = clamp(
          -state.x * 0.16 - state.vx * 0.42,
          -24,
          24,
        );
        state.angle += (targetDragAngle - state.angle) * 0.22 * dt;
        state.vAngle *= 0.7;
      }

      // Smooth 3D tilt easing
      const idleTiltY = state.isDragging
        ? 0
        : Math.cos(state.time * 0.85) * 1.8;
      state.tiltX += (state.targetTiltX - state.tiltX) * 0.14 * dt;
      state.tiltY += (state.targetTiltY + idleTiltY - state.tiltY) * 0.14 * dt;

      card.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotateZ(${state.angle.toFixed(2)}deg) rotateX(${state.tiltX.toFixed(2)}deg) rotateY(${state.tiltY.toFixed(2)}deg)`;

      if (heroImg && !state.isDragging) {
        heroImg.style.transform = `translate3d(${(-state.tiltY * 0.7).toFixed(2)}px, ${(state.tiltX * 0.6).toFixed(2)}px, 0) scale(1.04)`;
      }

      updateStrapGeometry();
    }

    // Hook into GSAP ticker for unified 60/120Hz frame pacing
    if (window.gsap?.ticker) {
      gsap.ticker.add((_, deltaTime) => {
        stepPhysics(deltaTime / 1000);
      });
    } else {
      let lastTs = performance.now();
      const loop = (now) => {
        stepPhysics((now - lastTs) / 1000);
        lastTs = now;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    // Pointer drag & elastic rubber-band limits (touch-friendly: vertical swipes scroll page)
    let pendingTouch = false;

    card.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".lanyard-flip-trigger")) return;
      state.pointerId = e.pointerId;
      state.startPointerX = e.clientX;
      state.startPointerY = e.clientY;
      state.startCardX = state.x;
      state.startCardY = state.y;
      state.lastPointerX = e.clientX;

      if (e.pointerType === "touch") {
        // Wait for axis intent before claiming drag so vertical page scroll stays native
        pendingTouch = true;
        state.isDragging = false;
      } else {
        pendingTouch = false;
        state.isDragging = true;
        card.setPointerCapture?.(e.pointerId);
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (e.pointerId !== state.pointerId) return;

      if (pendingTouch && !state.isDragging) {
        const dx = Math.abs(e.clientX - state.startPointerX);
        const dy = Math.abs(e.clientY - state.startPointerY);
        if (dy > 6 && dy >= dx) {
          // Vertical scroll gesture: release pointer and let browser scroll
          pendingTouch = false;
          state.pointerId = null;
          return;
        }
        if (dx > 8 && dx > dy) {
          pendingTouch = false;
          state.isDragging = true;
          state.startPointerX = e.clientX;
          state.startPointerY = e.clientY;
          state.startCardX = state.x;
          state.startCardY = state.y;
          state.lastPointerX = e.clientX;
        } else {
          return;
        }
      }

      if (!state.isDragging) return;
      const rawX = state.startCardX + (e.clientX - state.startPointerX);
      const rawY = state.startCardY + (e.clientY - state.startPointerY);

      // Soft rubber-band clamping (tighter horizontal bounds on narrow mobile screens)
      const maxDragX = window.innerWidth < 640 ? 44 : 95;
      const nextX = clamp(rawX, -maxDragX, maxDragX);
      const nextY = clamp(rawY, -34, 76);

      state.vx = (nextX - state.x) * 0.65;
      state.vy = (nextY - state.y) * 0.65;
      state.x = nextX;
      state.y = nextY;

      state.targetTiltY = clamp((e.clientX - state.lastPointerX) * 0.9, -14, 14);
      state.targetTiltX = clamp(-state.y * 0.14, -10, 10);
      state.lastPointerX = e.clientX;
    });

    const endDrag = (e) => {
      if (e?.pointerId !== undefined && e.pointerId !== state.pointerId) return;
      pendingTouch = false;
      if (!state.isDragging) {
        state.pointerId = null;
        return;
      }
      state.isDragging = false;
      state.pointerId = null;
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.vAngle += clamp(-state.vx * 0.35, -8, 8);
    };

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Subtle hover parallax across Hero on fine pointers
    if (heroSection && window.matchMedia("(pointer: fine)").matches) {
      let lastHoverX = null;
      heroSection.addEventListener("mousemove", (e) => {
        if (state.isDragging) return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        state.targetTiltX = -ny * 8;
        state.targetTiltY = nx * 10;

        if (lastHoverX !== null) {
          state.vx += clamp((e.clientX - lastHoverX) * 0.015, -0.5, 0.5);
        }
        lastHoverX = e.clientX;
      });

      heroSection.addEventListener("mouseleave", () => {
        lastHoverX = null;
        if (!state.isDragging) {
          state.targetTiltX = 0;
          state.targetTiltY = 0;
        }
      });
    }

    // 3D Flip interaction (front <-> back)
    function toggleFlip() {
      state.isFlipped = !state.isFlipped;
      if (flipper && window.gsap) {
        gsap.to(flipper, {
          rotationY: state.isFlipped ? 180 : 0,
          duration: 0.72,
          ease: "back.out(1.35)",
        });
      } else if (flipper) {
        flipper.style.transform = `rotateY(${state.isFlipped ? 180 : 0}deg)`;
      }
      state.vAngle += state.isFlipped ? 2.6 : -2.6;
      state.vx += state.isFlipped ? 1.8 : -1.8;
    }

    document.querySelectorAll(".lanyard-flip-trigger").forEach((btn) => {
      btn.addEventListener("pointerdown", (e) => e.stopPropagation());
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFlip();
      });
    });

    card.addEventListener("dblclick", (e) => {
      if (e.target.closest(".lanyard-flip-trigger")) return;
      toggleFlip();
    });

    window.addEventListener("resize", updateStrapGeometry);
    updateStrapGeometry();
  }

  function runPreloader() {
    const preloader = document.getElementById("preloader");
    const preloaderCenter = document.getElementById("preloader-center");
    const counterEl = document.getElementById("preloader-counter");
    const barEl = document.getElementById("preloader-bar");
    const ringEl = document.getElementById("preloader-ring");
    const statusEl = document.getElementById("preloader-status");

    if (disableMotion || !preloader || !window.gsap) {
      document.documentElement.classList.remove("is-loading");
      if (preloader) preloader.style.display = "none";
      return;
    }

    const ringLength = 150.8;

    // Prepare hero & floating navbar hidden before preloader curtain sweeps away
    gsap.set("#nav-pill, #mobile-pill-bar", {
      opacity: 0,
      y: -22,
      scale: 0.96,
    });
    gsap.set("[data-hero-stagger]", { opacity: 0, y: 34 });
    gsap.set("[data-hero-visual]", { opacity: 0, y: -18 });

    const progress = { value: 0 };
    const tl = gsap.timeline();

    tl.to(progress, {
      value: 100,
      duration: 1.35,
      ease: "power2.inOut",
      onUpdate: () => {
        const val = Math.round(progress.value);
        const ratio = progress.value / 100;
        if (counterEl)
          counterEl.textContent = `${String(val).padStart(2, "0")}%`;
        if (barEl) barEl.style.transform = `scaleX(${ratio})`;
        if (ringEl)
          ringEl.style.strokeDashoffset = String(ringLength * (1 - ratio));
        if (statusEl) {
          if (val > 30 && val <= 72) statusEl.textContent = "Proyek...";
          else if (val > 72 && val < 100) statusEl.textContent = "Animasi...";
          else if (val === 100) statusEl.textContent = "Siap";
        }
      },
    })
      .to(
        preloaderCenter,
        {
          opacity: 0,
          y: -22,
          scale: 0.96,
          duration: 0.35,
          ease: "power2.in",
        },
        "+=0.12",
      )
      .to(
        preloader,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "expo.inOut",
          onComplete: () => {
            preloader.style.display = "none";
            document.documentElement.classList.remove("is-loading");
          },
        },
        "-=0.1",
      )
      .to(
        "#nav-pill, #mobile-pill-bar",
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "expo.out",
          clearProps: "transform",
        },
        "-=0.45",
      )
      .to(
        "[data-hero-stagger]",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "transform",
        },
        "<0.06",
      )
      .to(
        "[data-hero-visual]",
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "expo.out",
          clearProps: "transform",
          onStart: () => {
            if (typeof lanyardImpulse === "function") {
              lanyardImpulse(4.2, -3.2);
            }
          },
        },
        "<0.08",
      );

    // Safety fallback if anything delays completion
    setTimeout(() => {
      if (document.documentElement.classList.contains("is-loading")) {
        preloader.style.display = "none";
        document.documentElement.classList.remove("is-loading");
        gsap.set(
          "#nav-pill, #mobile-pill-bar, [data-hero-stagger], [data-hero-visual]",
          { opacity: 1, y: 0, scale: 1 },
        );
      }
    }, 3600);
  }

  // ---------- BOOTSTRAP ----------
  document.addEventListener("DOMContentLoaded", () => {
    populateProfile();
    renderTechMarquee();
    renderCompetencies();
    renderProjectFilters();
    renderProjects(false);
    renderCollegeJourney();
    attachCardInteractions();
    renderExperienceTab("experience");
    setupExperienceTabs();
    populateCVSheet();
    setupCVModal();
    renderSocialLinks();
    setupMobileDrawer();
    setupContactActions();

    document
      .getElementById("close-project-modal")
      ?.addEventListener("click", closeProjectModal);
    document
      .getElementById("project-modal-backdrop")
      ?.addEventListener("click", closeProjectModal);

    setupHeroLanyard();
    initSmoothScrollAndAnimations();
    runPreloader();
  });
})();
