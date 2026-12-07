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

  // 2. Mouse Spotlight & Card Radial Glow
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

  // 5. Chapter 02: Interactive Social Post Grid -> Live Phone Frame + Breakdown Modal
  const postData = [
    {
      tag: "SHINING 3D",
      title: "3D Scanning for Precision Engineering",
      sub: "High-accuracy metrology capture",
      focus: "Translated SHINING 3D scanner accuracy and optical capture workflows into clean, application-focused visual posts for engineering buyers.",
      segments: "Automotive, Aerospace, Engineering, Manufacturing",
      alignment: "Planned across LinkedIn and Instagram to drive product inquiries and align qualified leads with technical demo engineers."
    },
    {
      tag: "GEOMAGIC",
      title: "Reverse Engineering & Scan-to-CAD",
      sub: "Mesh-to-CAD engineering workflows",
      focus: "Highlighted Geomagic software capabilities for converting physical legacy parts into clean editable CAD models.",
      segments: "Automotive, Defence, Manufacturing, Engineering",
      alignment: "Paired application visuals with LinkedIn outreach sequences targeting R&D and design engineers."
    },
    {
      tag: "INTAMSYS",
      title: "PEEK / PEKK Industrial 3D Printing",
      sub: "High-temperature polymer additive mfg",
      focus: "Showcased high-performance PEEK/PEKK materials and INTAMSYS industrial 3D printers for demanding thermal & mechanical environments.",
      segments: "Aerospace, Medical, Defence, Additive Manufacturing",
      alignment: "Supported multi-channel digital campaigns and event promotions connecting prospects with additive engineering teams."
    },
    {
      tag: "METROLOGY",
      title: "Dimensional Inspection & QA",
      sub: "Deviation mapping & part validation",
      focus: "Communicated fast non-contact dimensional inspection workflows for quality assurance teams replacing slow manual checks.",
      segments: "Automotive, Aerospace, Manufacturing",
      alignment: "Reinforced outbound LinkedIn messaging and post-expo follow-up decks for QA decision-makers."
    },
    {
      tag: "PRODUCTION",
      title: "Tooling, Jigs & Custom Fixtures",
      sub: "Shopfloor digital manufacturing aids",
      focus: "Visualized practical shopfloor ROI—producing custom jigs, fixtures, and tooling faster using industrial digital manufacturing.",
      segments: "Manufacturing, Automotive, Engineering",
      alignment: "Developed campaign concepts coordinated with sales teams to address real production bottlenecks."
    },
    {
      tag: "DIGITAL MFG",
      title: "Functional Prototypes",
      sub: "End-use engineering validation",
      focus: "Created product communication showing how industrial 3D printing accelerates functional prototype testing before mass tooling.",
      segments: "Engineering, Medical, Additive Manufacturing",
      alignment: "Distributed across LinkedIn, Instagram, and Open House / Conference promotional invitations."
    }
  ];

  const dcKicker = document.getElementById("dcKicker");
  const dcTitle = document.getElementById("dcTitle");
  const dcDesc = document.getElementById("dcDesc");

  const updateDevicePreview = (idx) => {
    const item = postData[idx];
    if (!item) return;
    if (dcKicker) dcKicker.textContent = `${item.tag} • APPLICATION`;
    if (dcTitle) dcTitle.textContent = item.title;
    if (dcDesc) dcDesc.textContent = item.focus;
  };

  const postModal = document.getElementById("postModal");
  const closePostModal = document.getElementById("closePostModal");
  let lastFocused = null;

  const openModal = (idx) => {
    const item = postData[idx];
    if (!item || !postModal) return;
    lastFocused = document.activeElement;
    document.getElementById("pmTitle").textContent = item.title;
    document.getElementById("pmArtTag").textContent = item.tag;
    document.getElementById("pmArtTitle").textContent = item.title;
    document.getElementById("pmArtSub").textContent = item.sub;
    document.getElementById("pmFocus").textContent = item.focus;
    document.getElementById("pmSegments").textContent = item.segments;
    document.getElementById("pmAlignment").textContent = item.alignment;
    postModal.hidden = false;
    postModal.classList.add("is-open");
    closePostModal?.focus();
  };

  const closeModal = () => {
    if (!postModal) return;
    postModal.classList.remove("is-open");
    postModal.hidden = true;
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  };

  document.querySelectorAll(".post-card").forEach((card) => {
    const idx = Number(card.getAttribute("data-post"));
    card.addEventListener("mouseenter", () => updateDevicePreview(idx));
    card.addEventListener("focus", () => updateDevicePreview(idx));
    card.addEventListener("click", () => {
      updateDevicePreview(idx);
      openModal(idx);
    });
  });

  closePostModal?.addEventListener("click", closeModal);
  postModal?.addEventListener("click", (e) => {
    if (e.target === postModal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && postModal?.classList.contains("is-open")) closeModal();
  });

  // 6. Target Verticals Interactive Matrix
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

  // 7. Certifications Filter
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

  // 8. Copy to Clipboard + Toast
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

  // 9. Quick Contact Form -> Mailto Composer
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

  // 10. Animated Counters, Scroll Progress & Reveal
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion || el.textContent.includes("+")) {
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
  const navTargets = document.querySelectorAll("[id='toc'], [id='work-outbound'], [id='work-social'], [id='work-events'], [id='toolkit'], [id='contact']");
  const navLinks = document.querySelectorAll(".nav-link");

  const syncOnScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = "";
    navTargets.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) {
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

  // 11. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
