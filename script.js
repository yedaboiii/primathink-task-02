(() => {
  "use strict";

  const WORKFLOW_STEPS = {
    research: {
      title: "Project Research",
      desc: "We audit competitors, define user personas, map conversion funnels, and set clear KPIs before writing code."
    },
    wireframes: {
      title: "Wireframes",
      desc: "We structure layout hierarchy, navigation paths, and content blocks early to eliminate friction."
    },
    design: {
      title: "Design",
      desc: "We craft brand-aligned visual systems, accessible contrast, typography, and responsive component states."
    },
    dev: {
      title: "Development",
      desc: "We engineer fast, maintainable front-end and full-stack solutions ready to scale."
    }
  };

  const SERVICES = [
    { name: "SEO", category: "marketing", label: "Digital Marketing", desc: "Technical audits, on-page optimization, and local search authority." },
    { name: "Social Media Marketing", category: "marketing", label: "Digital Marketing", desc: "Brand identity, editorial calendars, and social campaigns." },
    { name: "Paid Ads (PPC)", category: "marketing", label: "Digital Marketing", desc: "High-intent Google & Meta ads engineered for stronger ROAS." },
    { name: "Website Development", category: "web", label: "Web & Tech", desc: "Responsive, fast, and SEO-ready corporate websites." },
    { name: "E-Commerce", category: "web", label: "Web & Tech", desc: "Conversion-focused storefronts with streamlined checkout flows." },
    { name: "Website Maintenance", category: "web", label: "Web & Tech", desc: "Proactive uptime monitoring, security patches, and tuning." }
  ];

  const TESTIMONIALS = [
    { quote: "Recommend this team for Facebook & Instagram Ads Campaign. Happy with ROI!", author: "Kyle Brandon", role: "Marketing Head at Krazy Sa2, USA" },
    { quote: "PrimaThink rebuilt our web portal and streamlined inbound inquiries within the first month.", author: "Ananya Kulkarni", role: "Operations Director, Vidarbha Retail" },
    { quote: "Clear communication, dependable delivery timelines, and measurable organic search growth.", author: "Siddharth Joshi", role: "Founder, Nagpur Commerce Hub" }
  ];

  const $ = (id) => document.getElementById(id);

  // 1. Mobile Navigation
  const hamburgerBtn = $("hamburgerBtn");
  const primaryNav = $("primaryNav");
  const setNavOpen = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  };

  hamburgerBtn.addEventListener("click", () => {
    setNavOpen(!primaryNav.classList.contains("is-open"));
  });

  primaryNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setNavOpen(false);
  });

  // 2. Workflow Tabs (Event Delegation + Fade)
  const workflowTabs = $("workflowTabs");
  const workflowPanel = $("workflowPanel");
  const panelTitle = workflowPanel.querySelector("h3");
  const panelDesc = workflowPanel.querySelector("p");
  let tabTimer = 0;

  const selectTab = (btn) => {
    const step = btn && WORKFLOW_STEPS[btn.dataset.k];
    if (!step) return;

    [...workflowTabs.children].forEach((tab) => {
      const active = tab === btn;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    clearTimeout(tabTimer);
    workflowPanel.classList.add("is-fading");
    tabTimer = setTimeout(() => {
      panelTitle.textContent = step.title;
      panelDesc.textContent = step.desc;
      workflowPanel.classList.remove("is-fading");
    }, 120);
  };

  workflowTabs.addEventListener("click", (e) => {
    selectTab(e.target.closest(".tab-btn"));
  });
  selectTab(workflowTabs.firstElementChild);

  // 3. Filterable Services Grid + Dropdown Population
  const servicesGrid = $("servicesGrid");
  const serviceFilters = $("serviceFilters");
  const serviceSelect = $("serviceSelect");

  ["General Consultation", ...SERVICES.map((s) => s.name)].forEach((name) => {
    serviceSelect.append(new Option(name, name));
  });

  const cardFrag = document.createDocumentFragment();
  const serviceCards = SERVICES.map((svc) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.category = svc.category;
    card.innerHTML = `
      <span class="service-tag">${svc.label}</span>
      <h3>${svc.name}</h3>
      <p>${svc.desc}</p>
      <button type="button" class="btn btn-secondary" data-modal="${svc.name}">
        Request Quote
      </button>
    `;
    cardFrag.append(card);
    return card;
  });
  servicesGrid.append(cardFrag);

  serviceFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    const filter = btn.dataset.f;
    [...serviceFilters.children].forEach((b) => {
      b.classList.toggle("is-active", b === btn);
    });

    serviceCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });

  // 4. Testimonial Carousel (Hover Pause + Dots)
  const quoteEl = $("testimonialQuote");
  const authorEl = $("testimonialAuthor");
  const roleEl = $("testimonialRole");
  const dotsEl = $("testimonialDots");
  const sliderEl = $("testimonialSlider");
  let slideIdx = 0;
  let autoTimer = 0;

  const renderSlide = (next) => {
    slideIdx = (next + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[slideIdx];
    quoteEl.textContent = `“${item.quote}”`;
    authorEl.textContent = item.author;
    roleEl.textContent = item.role;

    [...dotsEl.children].forEach((dot, i) => {
      const active = i === slideIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  const dotFrag = document.createDocumentFragment();
  TESTIMONIALS.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    dotFrag.append(dot);
  });
  dotsEl.append(dotFrag);

  dotsEl.addEventListener("click", (e) => {
    const index = [...dotsEl.children].indexOf(e.target);
    if (index >= 0) renderSlide(index);
  });

  const startAutoSlide = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => renderSlide(slideIdx + 1), 5000);
  };

  $("prevSlide").addEventListener("click", () => renderSlide(slideIdx - 1));
  $("nextSlide").addEventListener("click", () => renderSlide(slideIdx + 1));
  sliderEl.addEventListener("mouseenter", () => clearInterval(autoTimer));
  sliderEl.addEventListener("mouseleave", startAutoSlide);

  renderSlide(0);
  startAutoSlide();

  // 5. Consultation Dialog + 10-Digit Validation + JSON Console Log
  const dialog = $("inquiryDialog");
  const form = $("inquiryForm");
  const confirmationBox = $("confirmationBox");
  const confirmationMsg = $("confirmationMsg");

  const clearErrors = () => {
    form.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
  };

  const setError = (field, message) => {
    const el = form.querySelector(`[data-e="${field}"]`);
    if (el) el.textContent = message;
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-modal]");
    if (!trigger) return;

    setNavOpen(false);
    clearErrors();
    form.hidden = false;
    confirmationBox.hidden = true;
    serviceSelect.value = trigger.dataset.modal;
    dialog.showModal();
  });

  $("closeDialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const data = Object.fromEntries(new FormData(form));
    data.fullName = data.fullName.trim();
    data.email = data.email.trim();
    data.phone = data.phone.replace(/\D/g, "");
    data.brief = data.brief.trim();

    let isValid = true;
    if (data.fullName.length < 2) {
      setError("fullName", "Please enter your full name.");
      isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("email", "Please enter a valid email address.");
      isValid = false;
    }
    if (!/^\d{10}$/.test(data.phone)) {
      setError("phone", "Please enter a valid 10-digit phone number.");
      isValid = false;
    }
    if (data.brief.length < 10) {
      setError("brief", "Please share at least 10 characters about your project.");
      isValid = false;
    }

    if (!isValid) return;

    console.log(
      "PrimaThink Consultation Inquiry:",
      JSON.stringify({ ...data, submittedAt: new Date().toISOString() }, null, 2)
    );

    form.hidden = true;
    confirmationBox.hidden = false;
    confirmationMsg.textContent = `Thanks, ${data.fullName}. We logged your ${data.service} inquiry and will contact ${data.email} shortly.`;
  });

  $("newInquiryBtn").addEventListener("click", () => {
    form.reset();
    clearErrors();
    confirmationBox.hidden = true;
    form.hidden = false;
  });

  // 6. Footer Year
  $("year").textContent = String(new Date().getFullYear());
})();
