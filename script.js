(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("mainNav");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  // Interactive Plastic Polymer Grade Inspector
  const plasticGrades = {
    pet: {
      sources: "Clear & colored PET bottles, thermoformed sheets, strapping bands, and factory preform rejections.",
      output: "Hot-washed PET flakes & clean baled feedstock ready for fiber and sheet extrusion."
    },
    hdpe: {
      sources: "Chemical drums, industrial barrels, blow-molded carboys, pipes, crates, and molding lumps.",
      output: "Sorted high-density regrind and pelletized HDPE granules for pipe and container molding."
    },
    ldpe: {
      sources: "Pallet shrink wrap, warehouse stretch film, agricultural liners, and clean packaging roll waste.",
      output: "Agglomerated and reprocessed LDPE raw granules for industrial film and bag production."
    },
    pp: {
      sources: "Injection-molded runners, battery/automotive casings, woven sacks, caps, and industrial trays.",
      output: "Color-sorted PP regrind and impact-grade granules for automotive and household molding."
    },
    pvc: {
      sources: "Rigid PVC conduits, window profiles, industrial ducting offcuts, and clean flexible cable jackets.",
      output: "Pulverized & compounded PVC raw material suitable for conduit and profile extrusion."
    },
    eng: {
      sources: "Engineering polymers including ABS housings, Nylon (PA6/PA66), Polycarbonate sheets, and Acrylic offcuts.",
      output: "High-value specialty polymer regrind graded cleanly without cross-contamination."
    }
  };

  const plasticTabs = document.querySelectorAll("#plasticGradeTabs .spec-pill");
  const plasticSources = document.getElementById("plasticSources");
  const plasticOutput = document.getElementById("plasticOutput");

  plasticTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.grade;
      const entry = plasticGrades[key];
      if (!entry) return;
      plasticTabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (plasticSources) plasticSources.textContent = entry.sources;
      if (plasticOutput) plasticOutput.textContent = entry.output;
    });
  });

  // Interactive Lab Vessels, Motors & Machinery Inspector
  const metalCategories = {
    vessels: {
      sources: "SS 304 & SS 316 laboratory vessels, chemical reactors, mixing tanks, autoclaves, condensers, and stainless benches.",
      output: "Non-destructive alloy separation so high-grade stainless steel receives full alloy value before smelting.",
      target: "Lab Metal Scrap & SS Vessels"
    },
    motors: {
      sources: "Burnt, obsolete, or surplus 3-phase & single-phase electric motors, submersible pumps, transformers, and stator armatures.",
      output: "Rated by internal copper winding recovery alongside aluminium or cast-iron motor housings.",
      target: "Electric Motors & Copper Windings"
    },
    machines: {
      sources: "Decommissioned CNC & lathe machines, air compressors, industrial chillers, gearboxes, blowers, and MS plant frames.",
      output: "On-site dismantling, crane/loading support, and separate valuation for precision steel, alloys, and cast iron.",
      target: "Industrial Machines & Plant Scrap"
    },
    alloys: {
      sources: "Insulated copper cables, busbars, brass valves & laboratory fittings, aluminium extrusions, and heat-exchanger fins.",
      output: "Spot digital weighing and top market rates for bright copper, brass, and clean aluminium grades.",
      target: "Aluminium / Brass / Copper Alloys"
    }
  };

  const metalTabs = document.querySelectorAll("#metalGradeTabs .spec-pill");
  const metalSources = document.getElementById("metalSources");
  const metalOutput = document.getElementById("metalOutput");
  const metalQuoteBtn = document.getElementById("metalQuoteBtn");

  metalTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.metal;
      const entry = metalCategories[key];
      if (!entry) return;
      metalTabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (metalSources) metalSources.textContent = entry.sources;
      if (metalOutput) metalOutput.textContent = entry.output;
      if (metalQuoteBtn) metalQuoteBtn.dataset.quoteTarget = entry.target;
    });
  });

  // Sync quick category chips and dropdown in Quote Form
  const materialSelect = document.getElementById("qMaterial");
  const messageInput = document.getElementById("qMessage");
  const catChips = document.querySelectorAll("#quickCatChips .cat-chip");

  const setCategoryValue = (value, shouldScroll = false) => {
    if (!value) return;
    if (materialSelect) {
      const match = Array.from(materialSelect.options).find((o) => o.value === value);
      if (match) materialSelect.value = value;
    }
    catChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.catValue === value);
    });
    if (shouldScroll) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      messageInput?.focus({ preventScroll: true });
    }
  };

  catChips.forEach((chip) => {
    chip.addEventListener("click", () => setCategoryValue(chip.dataset.catValue, false));
  });

  materialSelect?.addEventListener("change", () => {
    setCategoryValue(materialSelect.value, false);
  });

  document.querySelectorAll("[data-quote-target]").forEach((btn) => {
    btn.addEventListener("click", () => setCategoryValue(btn.dataset.quoteTarget, true));
  });

  // Animated stats counter
  const statEls = document.querySelectorAll("[data-count]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const duration = 900;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased).toLocaleString("en-IN");
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    statEls.forEach((el) => observer.observe(el));
  }

  // One-tap copy buttons on visiting card bar
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = value;
      }
    });
  });

  // Quote Form submission (Email, WhatsApp, Copy)
  const quoteForm = document.getElementById("quoteForm");
  const feedbackEl = document.getElementById("formFeedback");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");

  const getValidatedPayload = () => {
    if (!quoteForm) return null;
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return null;
    }
    const data = new FormData(quoteForm);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const material = String(data.get("material") || "").trim();
    const quantity = String(data.get("quantity") || "").trim() || "Not specified";
    const message = String(data.get("message") || "").trim();

    const text = [
      `Scrap Pickup / Rate Enquiry — P.D. Associate`,
      `Name / Company: ${name}`,
      `Phone: ${phone}`,
      `Category: ${material}`,
      `Approx. Quantity: ${quantity}`,
      `Details: ${message}`
    ].join("\n");

    return { name, phone, material, quantity, message, text };
  };

  if (quoteForm && feedbackEl) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = getValidatedPayload();
      if (!payload) return;
      const subject = encodeURIComponent(`Scrap Enquiry (${payload.material}) — ${payload.name}`);
      const body = encodeURIComponent(payload.text);
      feedbackEl.textContent = "Opening your email app with the enquiry details…";
      window.location.href = `mailto:shreeshakthi46@gmail.com?subject=${subject}&body=${body}`;
    });

    whatsappBtn?.addEventListener("click", () => {
      const payload = getValidatedPayload();
      if (!payload) return;
      const url = `https://wa.me/919898424005?text=${encodeURIComponent(payload.text)}`;
      feedbackEl.textContent = "Opening WhatsApp for 9898424005…";
      window.open(url, "_blank", "noopener,noreferrer");
    });

    copyQuoteBtn?.addEventListener("click", async () => {
      const payload = getValidatedPayload();
      if (!payload) return;
      try {
        await navigator.clipboard.writeText(payload.text);
        feedbackEl.textContent = "Enquiry summary copied to clipboard!";
      } catch {
        feedbackEl.textContent = "Unable to copy automatically — please call 9898424005.";
      }
    });
  }
})();
