(() => {
  "use strict";

  const WORKFLOW_STEPS = {
    research: {
      tag: "Stage 01 · Discovery",
      title: "Project Research",
      desc: "We audit competitors, interview stakeholders, map search intent, and set conversion baselines before touching layout.",
      deliverables: ["Competitor teardown", "Audience map", "KPI brief"]
    },
    wireframes: {
      tag: "Stage 02 · Structure",
      title: "Wireframes",
      desc: "We sketch information hierarchy, navigation flows, and proof placement so pages persuade before they look pretty.",
      deliverables: ["User flows", "Low-fi blueprints", "CTA hierarchy"]
    },
    design: {
      tag: "Stage 03 · Craft",
      title: "Design",
      desc: "We build cohesive typography, accessible contrast, and responsive components tailored to your brand voice.",
      deliverables: ["Design tokens", "Responsive UI kit", "Motion notes"]
    },
    dev: {
      tag: "Stage 04 · Engineering",
      title: "Development",
      desc: "We ship fast, semantic front-end and full-stack builds wired for analytics, SEO, and long-term maintenance.",
      deliverables: ["Clean codebase", "Speed & SEO QA", "Launch handoff"]
    }
  };

  const SERVICES = [
    { name: "SEO", category: "marketing", label: "Digital Marketing", desc: "Technical audits, on-page structure, and local search authority that compound." },
    { name: "Social Media Marketing", category: "marketing", label: "Digital Marketing", desc: "Editorial calendars, creative direction, and community campaigns with a point of view." },
    { name: "Paid Ads (PPC)", category: "marketing", label: "Digital Marketing", desc: "Search and paid social funnels tuned for qualified pipeline rather than vanity clicks." },
    { name: "Website Development", category: "web", label: "Web & Tech", desc: "Responsive, fast corporate sites engineered with semantic markup and clean state." },
    { name: "E-Commerce", category: "web", label: "Web & Tech", desc: "Storefronts built around catalog clarity, frictionless checkout, and repeat orders." },
    { name: "Website Maintenance", category: "web", label: "Web & Tech", desc: "Uptime monitoring, security patching, backups, and steady performance care." }
  ];

  const TESTIMONIALS = [
    { quote: "Recommend this team for Facebook & Instagram Ads Campaign. Happy with ROI!", author: "Kyle Brandon", role: "Marketing Head at Krazy Sa2, USA" },
    { quote: "PrimaThink rebuilt our web portal and lifted qualified inquiries in the first month.", author: "Ananya Kulkarni", role: "Operations Director, Vidarbha Retail" },
    { quote: "Clear communication, dependable timelines, and measurable organic search growth.", author: "Siddharth Joshi", role: "Founder, Nagpur Commerce Hub" }
  ];

  const $ = (id) => document.getElementById(id);

  // 1. Sticky Header & Mobile Drawer
  const burger = $("hamburgerBtn");
  const nav = $("primaryNav");
  const setNavOpen = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setNavOpen(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNavOpen(false); });

  // 2. Workflow Tabs (Event Delegation + Crossfade)
  const tabs = $("workflowTabs");
  const panel = $("workflowPanel");
  let tabTimer = 0;

  const selectTab = (btn) => {
    const step = btn && WORKFLOW_STEPS[btn.dataset.k];
    if (!step) return;
    [...tabs.children].forEach((t) => {
      const on = t === btn;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    clearTimeout(tabTimer);
    panel.classList.add("is-fading");
    tabTimer = setTimeout(() => {
      $("wfTag").textContent = step.tag;
      $("wfTitle").textContent = step.title;
      $("wfDesc").textContent = step.desc;
      $("wfList").innerHTML = step.deliverables.map((d) => `<li>${d}</li>`).join("");
      panel.classList.remove("is-fading");
    }, 120);
  };
  tabs.addEventListener("click", (e) => selectTab(e.target.closest(".wf-tab")));
  selectTab(tabs.firstElementChild);

  // 3. Filterable Services Grid + Select Population
  const grid = $("servicesGrid");
  const filters = $("serviceFilters");
  const serviceSelect = $("serviceSelect");

  ["General Consultation", ...SERVICES.map((s) => s.name)].forEach((name) => {
    serviceSelect.append(new Option(name, name));
  });

  const frag = document.createDocumentFragment();
  const cards = SERVICES.map((s) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.category = s.category;
    card.innerHTML = `
      <span class="service-tag">${s.label}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <button type="button" class="service-link" data-modal="${s.name}">Request Quote &rarr;</button>
    `;
    frag.append(card);
    return card;
  });
  grid.append(frag);

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    const f = btn.dataset.f;
    [...filters.children].forEach((b) => b.classList.toggle("is-active", b === btn));
    cards.forEach((c) => { const hide = f !== "all" && c.dataset.category !== f; c.hidden = hide; c.classList.toggle("is-hidden", hide); });
  });

  // 4. Testimonial Carousel (Hover Pause + Dots)
  const dots = $("testimonialDots");
  const slider = $("testimonialSlider");
  const pauseIndicator = $("pauseIndicator");
  let idx = 0, timer = 0;

  const renderSlide = (next) => {
    idx = (next + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[idx];
    $("testimonialQuote").textContent = `“${item.quote}”`;
    $("testimonialAuthor").textContent = item.author;
    $("testimonialRole").textContent = item.role;
    [...dots.children].forEach((d, i) => {
      const on = i === idx;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-selected", String(on));
    });
  };

  const dotFrag = document.createDocumentFragment();
  TESTIMONIALS.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    dotFrag.append(dot);
  });
  dots.append(dotFrag);
  dots.addEventListener("click", (e) => {
    const i = [...dots.children].indexOf(e.target);
    if (i >= 0) renderSlide(i);
  });

  const startAuto = () => {
    clearInterval(timer);
    pauseIndicator.textContent = "Auto-rotates every 5s · Hover to pause";
    timer = setInterval(() => renderSlide(idx + 1), 5000);
  };
  const stopAuto = () => {
    clearInterval(timer);
    pauseIndicator.textContent = "Paused on hover";
  };

  $("prevSlide").addEventListener("click", () => renderSlide(idx - 1));
  $("nextSlide").addEventListener("click", () => renderSlide(idx + 1));
  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  renderSlide(0);
  startAuto();

  // 5. Consultation Modal + Validation + JSON Console Log
  const dialog = $("inquiryDialog");
  const form = $("inquiryForm");
  const okBox = $("confirmationBox");

  const clearErrors = () => form.querySelectorAll(".error-msg").forEach((el) => { el.textContent = ""; });
  const setError = (field, msg) => {
    const el = form.querySelector(`[data-e="${field}"]`);
    if (el) el.textContent = msg;
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-modal]");
    if (!trigger) return;
    setNavOpen(false);
    clearErrors();
    form.hidden = false;
    okBox.hidden = true;
    serviceSelect.value = trigger.dataset.modal;
    dialog.showModal();
  });

  $("closeDialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();
    const data = Object.fromEntries(new FormData(form));
    data.fullName = data.fullName.trim();
    data.email = data.email.trim();
    data.phone = data.phone.replace(/\D/g, "");
    data.brief = data.brief.trim();

    let valid = true;
    if (data.fullName.length < 2) { setError("fullName", "Please enter your full name."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { setError("email", "Enter a valid email address."); valid = false; }
    if (!/^\d{10}$/.test(data.phone)) { setError("phone", "Enter a 10-digit phone number."); valid = false; }
    if (data.brief.length < 10) { setError("brief", "Share at least 10 characters about your project."); valid = false; }
    if (!valid) return;

    console.log("PrimaThink Consultation Inquiry:", JSON.stringify({ ...data, submittedAt: new Date().toISOString() }, null, 2));
    form.hidden = true;
    okBox.hidden = false;
    $("confirmationMsg").textContent = `Thanks, ${data.fullName}. Your ${data.service} inquiry is logged for ${data.email}.`;
  });

  $("newInquiryBtn").addEventListener("click", () => {
    form.reset();
    clearErrors();
    okBox.hidden = true;
    form.hidden = false;
  });

  $("year").textContent = String(new Date().getFullYear());
})();

