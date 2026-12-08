/* ==========================================================================
   Portfolio Interactivity — Filters, Case Study Modal, Nav & Contact Form
   ========================================================================== */

(() => {
  const CASE_STUDIES = {
    kinetix: {
      category: "FINTECH · PRODUCT DESIGN · 2026",
      title: "Kinetix Treasury Workspace",
      summary:
        "Streamlining multi-currency cashflow visibility and high-stakes payment approvals for mid-market finance teams.",
      role: "Lead Product Designer",
      timeline: "16 Weeks",
      deliverables: "Research, IA, UI & Prototype",
      challenge:
        "Controllers were toggling between 5 separate bank portals and spreadsheets to reconcile daily balances, leading to delayed vendor payouts and approval bottlenecks.",
      insights: [
        "Shadowed 11 finance controllers and found 68% of their morning was spent verifying FX conversion rates before approving transfers.",
        "Approval queues lacked risk context—signers needed inline anomaly flags rather than opening separate audit PDFs.",
        "Users preferred keyboard-first batch approvals over multi-step modal wizards."
      ],
      solution:
        "Designed a unified Treasury Command View featuring real-time multi-currency net positions, inline FX lock previews, and a split-pane approval drawer with contextual audit trails.",
      outcome:
        "Impact: Reduced daily cash reconciliation time by 42% and lifted weekly batch-approval completion rate to 94% within two months of launch."
    },
    verve: {
      category: "DIGITAL HEALTH · MOBILE UX · 2025",
      title: "Verve Care Companion",
      summary:
        "A calm, accessible post-discharge care app helping patients and caregivers stay on track with recovery plans.",
      role: "Senior UI/UX Designer",
      timeline: "12 Weeks",
      deliverables: "Usability Study, Mobile UI",
      challenge:
        "Patients discharged after outpatient procedures felt overwhelmed by dense paper packets, resulting in missed medication windows and avoidable follow-up calls.",
      insights: [
        "Tested early prototypes with 14 adults aged 55–78; small tap targets and low-contrast labels were the top abandonment triggers.",
        "Patients thought in terms of time-of-day routines ('After breakfast') rather than clinical dosage schedules.",
        "Caregivers needed a lightweight view-only summary to support family members remotely."
      ],
      solution:
        "Created a high-contrast, routine-grouped daily checklist with 48px minimum touch targets, plain-language instructions, and one-tap caregiver progress sharing.",
      outcome:
        "Impact: Increased 30-day care-plan adherence from 58% to 84% and reduced non-urgent clinic triage calls by 29%."
    },
    forma: {
      category: "DESIGN SYSTEMS · FIGMA & TOKENS · 2025",
      title: "Forma Design System",
      summary:
        "A unified, token-driven component architecture bridging four product teams and two brand themes.",
      role: "Design Systems Lead",
      timeline: "20 Weeks",
      deliverables: "Tokens, 64 Components, Docs",
      challenge:
        "Rapid feature growth left four product squads maintaining duplicate button, table, and modal variants with inconsistent keyboard focus states and contrast ratios.",
      insights: [
        "Audited 180+ production screens and uncovered 19 distinct modal implementations and 11 shades of primary blue.",
        "Engineers wanted semantic token names mapped directly from Figma Variables to CSS custom properties.",
        "Designers needed clear 'do / don't' usage examples directly inside component descriptions."
      ],
      solution:
        "Architected a 3-tier token taxonomy (primitive, semantic, component), rebuilt 64 WCAG AA compliant Figma components with auto-layout, and shipped interactive documentation.",
      outcome:
        "Impact: Cut design-to-engineering handoff review cycles in half and reached 95% component adoption across 9 product squads."
    },
    arcadia: {
      category: "ART DIRECTION · EDITORIAL WEB · 2024",
      title: "Arcadia Journal & Identity",
      summary:
        "Crafting a tactile digital reading experience and visual identity for an independent architecture quarterly.",
      role: "Creative & Web Designer",
      timeline: "10 Weeks",
      deliverables: "Identity, Editorial Grid, Web",
      challenge:
        "Arcadia's print issues were beloved for their photography and pacing, but their legacy blog felt cramped, cluttered with sidebars, and failed to convert print readers.",
      insights: [
        "Reader surveys revealed long-form essays were mostly read on tablets and laptops in the evening.",
        "Generous line-height, footnotes placed in marginalia, and distraction-free image plates mirrored the print sensibility.",
        "Combining article previews with transparent issue membership raised checkout trust."
      ],
      solution:
        "Developed an asymmetric 12-column editorial grid pairing Instrument Serif display headlines with crisp sans-serif body copy, marginalia notes, and a frictionless subscription flow.",
      outcome:
        "Impact: Boosted average essay reading time by 38% and more than doubled digital-plus-print memberships in Issue 14's launch quarter."
    }
  };

  const PROJECT_ORDER = Object.keys(CASE_STUDIES);
  let activeProjectKey = null;
  let lastFocusedElement = null;

  // Elements
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const modal = document.getElementById("caseStudyModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // Sticky Header Shadow on Scroll
  const handleScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile Menu Drawer
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Project Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Case Study Modal Rendering
  const renderModal = (key) => {
    const data = CASE_STUDIES[key];
    if (!data) return;

    activeProjectKey = key;
    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalRole").textContent = data.role;
    document.getElementById("modalTimeline").textContent = data.timeline;
    document.getElementById("modalDeliverables").textContent = data.deliverables;
    document.getElementById("modalChallenge").textContent = data.challenge;
    document.getElementById("modalSolution").textContent = data.solution;
    document.getElementById("modalOutcome").textContent = data.outcome;

    const insightsList = document.getElementById("modalInsights");
    insightsList.innerHTML = "";
    data.insights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      insightsList.appendChild(li);
    });

    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;
  };

  const openModal = (key, triggerEl) => {
    lastFocusedElement = triggerEl || document.activeElement;
    renderModal(key);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project, card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(card.dataset.project, card);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  const stepProject = (delta) => {
    if (!activeProjectKey) return;
    const idx = PROJECT_ORDER.indexOf(activeProjectKey);
    const nextIdx = (idx + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    renderModal(PROJECT_ORDER[nextIdx]);
  };

  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepProject(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepProject(1));

  // Copy Email to Clipboard
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(emailText);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyEmailBtn.textContent = "Selected";
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });
  }

  // Contact Form Validation & Feedback
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("nameInput").value.trim();
      const email = document.getElementById("emailInput").value.trim();
      const message = document.getElementById("messageInput").value.trim();

      if (!name || !email || !email.includes("@") || !message) {
        formStatus.style.color = "#b91c1c";
        formStatus.textContent = "Please fill in your name, a valid email, and a short message.";
        return;
      }

      formStatus.style.color = "var(--status-green)";
      formStatus.textContent = `Thanks, ${name}! Your inquiry is ready — replace this demo handler with your form endpoint (e.g., Formspree) when deploying.`;
      contactForm.reset();
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active Nav Highlighting on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
})();
