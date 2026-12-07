(() => {
  const html = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // 1. Theme Persistence & Toggle
  const savedTheme = localStorage.getItem("gp-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("gp-portfolio-theme", next);
    });
  }

  // 2. Subtle Cursor Spotlight & Card Radial Spotlights (Mouse only)
  const cursorGlow = document.getElementById("cursorGlow");
  if (finePointer && !reducedMotion) {
    if (cursorGlow) {
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        cursorGlow.style.opacity = "1";
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      });
      window.addEventListener("pointerleave", () => {
        cursorGlow.style.opacity = "0";
      });
    }

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Print / Save CV
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // 5. Hero Growth Console Tabs
  const consoleTabs = document.querySelectorAll(".console-tab");
  const consolePanes = document.querySelectorAll(".console-pane");

  consoleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-console");
      consoleTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      consolePanes.forEach((pane) => {
        pane.classList.toggle("is-active", pane.id === `console-${target}`);
      });
    });
  });

  // 6. Campaign Playbook Tabs
  const playbookTabs = document.querySelectorAll(".playbook-tab");
  const playbookPanels = document.querySelectorAll(".playbook-panel");

  playbookTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      playbookTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      playbookPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.id === `panel-${target}`);
      });
    });
  });

  // 7. Target Verticals Interactive Matrix
  const verticalData = {
    automotive: {
      badge: "Mobility & Tier-1/2 Suppliers",
      title: "Automotive",
      desc: "Targeted LinkedIn outreach, connection notes, follow-ups, and email campaigns centered on 3D scanning, dimensional inspection, reverse engineering, and rapid tooling/jigs/fixtures.",
      tags: ["3D Scanning", "Dimensional Inspection", "Jigs & Fixtures", "Reverse Engineering"]
    },
    aerospace: {
      badge: "High-Precision Flight Systems",
      title: "Aerospace",
      desc: "Decision-maker research and application-focused messaging around tight-tolerance metrology inspection, reverse engineering, and high-performance PEEK/PEKK 3D printing workflows.",
      tags: ["Metrology Inspection", "PEEK / PEKK", "Geomagic Software", "Functional Prototypes"]
    },
    defence: {
      badge: "Mission-Critical Engineering",
      title: "Defence",
      desc: "Account-based prospect identification and specialized B2B outreach aligned with rugged functional prototyping, reverse engineering, and digital manufacturing capabilities.",
      tags: ["Reverse Engineering", "INTAMSYS Printers", "Digital Manufacturing", "Tooling"]
    },
    medical: {
      badge: "Healthcare & MedTech",
      title: "Medical",
      desc: "Targeted campaigns connecting medical engineering teams with precision 3D scanning, custom fixture development, and high-temperature polymer additive manufacturing.",
      tags: ["SHINING 3D Scanners", "PEEK / PEKK", "Precision Fixtures", "Prototyping"]
    },
    manufacturing: {
      badge: "Industrial Production",
      title: "Manufacturing",
      desc: "Prospecting via LinkedIn Sales Navigator, Apollo, Google Maps, and Apify to help production teams adopt digital manufacturing, inspection, and custom tooling solutions.",
      tags: ["Digital Manufacturing", "Tooling & Fixtures", "Dimensional Inspection", "Lead Databases"]
    },
    engineering: {
      badge: "Design & R&D Services",
      title: "Engineering",
      desc: "Cross-functional alignment with sales and technical teams to map customer R&D requirements to SHINING 3D scanners, Geomagic software, and prototyping solutions.",
      tags: ["Geomagic Workflows", "3D Scanning", "Technical Alignment", "B2B Outreach"]
    },
    additive: {
      badge: "Industrial 3D Printing",
      title: "Additive Manufacturing",
      desc: "Product and application marketing for INTAMSYS industrial 3D printers, PEEK/PEKK materials, and end-use tooling—supported by expo, conference, and Open House promotions.",
      tags: ["INTAMSYS 3D Printers", "PEEK / PEKK", "Expo & Open House", "Functional Prototypes"]
    }
  };

  const verticalChips = document.querySelectorAll(".vertical-chip");
  const verticalBadge = document.getElementById("verticalBadge");
  const verticalTitle = document.getElementById("verticalTitle");
  const verticalDesc = document.getElementById("verticalDesc");
  const verticalTags = document.getElementById("verticalTags");

  verticalChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-vertical");
      const info = verticalData[key];
      if (!info) return;

      verticalChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      verticalBadge.textContent = info.badge;
      verticalTitle.textContent = info.title;
      verticalDesc.textContent = info.desc;
      verticalTags.innerHTML = info.tags.map((tag) => `<span>${tag}</span>`).join("");
    });
  });

  // 8. Certifications Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const certCards = document.querySelectorAll(".cert-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      certCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const visible = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // 9. Copy to Clipboard + Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Ready to copy: ${value}`);
      }
    });
  });

  // 10. Quick Contact Form -> Mailto Composer
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const company = document.getElementById("senderCompany").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${name}${company ? ` (${company})` : ""}`
      );
      const body = encodeURIComponent(
        `Hi Guru Prasad,\n\n${message}\n\nBest regards,\n${name}${company ? `\n${company}` : ""}`
      );
      window.location.href = `mailto:akguruprasad24@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }

  // 11. KPI Counters, Scroll Reveal, Progress Bar & Active Nav Tracking
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 420;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = `${target.toFixed(decimals)}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const syncOnScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 150) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
    });

    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) {
        el.classList.add("is-visible");
        el.querySelectorAll("[data-count]").forEach(animateCounter);
      }
    });
  };

  window.addEventListener("scroll", syncOnScroll, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(syncOnScroll, 60));

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll("[data-count]").forEach(animateCounter);
  }
  syncOnScroll();

  // 12. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
