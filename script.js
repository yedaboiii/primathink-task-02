(() => {
  "use strict";

  const WORKFLOW = Object.freeze({
    research: {
      title: "Project Research",
      desc: "Project is a process of producing an unusual result. We audit competitors, define user personas, map conversion funnels, and set clear KPIs before writing code."
    },
    wireframes: {
      title: "Wireframes",
      desc: "A wireframe is a visual representation of a user interface. We structure layout hierarchy, navigation paths, and content blocks early to eliminate friction."
    },
    design: {
      title: "Design",
      desc: "Designing stuff that shines. You enhance your business with accessible visual systems, brand-aligned typography, and responsive component states."
    },
    development: {
      title: "Development",
      desc: "The goal isn't to build a website; the goal is to build your business. We engineer fast, maintainable front-end and full-stack solutions ready for scale."
    }
  });

  const TESTIMONIALS = Object.freeze([
    { quote: "Recommend this team for Facebook & Instagram Ads Campaign. Happy with ROI!", author: "Kyle Brandon", role: "Marketing Head at Krazy Sa2, USA" },
    { quote: "PrimaThink rebuilt our web portal and streamlined inbound inquiries within the first month.", author: "Ananya Kulkarni", role: "Operations Director, Vidarbha Retail" },
    { quote: "Clear communication, dependable delivery timelines, and measurable organic search growth.", author: "Siddharth Joshi", role: "Founder, Nagpur Commerce Hub" }
  ]);

  const $ = (id) => document.getElementById(id);

  // Header & mobile drawer
  const hamburger = $("hamburgerBtn");
  const nav = $("primaryNav");
  const setNavOpen = (open) => {
    nav.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  };

  hamburger?.addEventListener("click", () => setNavOpen(!nav.classList.contains("is-open")));
  nav?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setNavOpen(false);
  });

  // Workflow tabs
  const tabBtns = [...document.querySelectorAll(".tab-btn")];
  const panel = $("workflowPanel");
  const panelTitle = $("workflowTitle");
  const panelDesc = $("workflowDesc");
  let tabTimer = 0;

  panel?.previousElementSibling?.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    const item = btn && WORKFLOW[btn.dataset.tab];
    if (!item) return;

    tabBtns.forEach((t) => {
      const active = t === btn;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    clearTimeout(tabTimer);
    panel.classList.add("is-fading");
    tabTimer = setTimeout(() => {
      panelTitle.textContent = item.title;
      panelDesc.textContent = item.desc;
      panel.classList.remove("is-fading");
    }, 120);
  });

  // Service filter
  const filterBtns = [...document.querySelectorAll(".filter-btn")];
  const cards = [...document.querySelectorAll(".service-card")];

  document.querySelector(".filter-group")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    cards.forEach((card) => card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter));
  });

  // Testimonial carousel
  const quoteEl = $("testimonialQuote");
  const authorEl = $("testimonialAuthor");
  const roleEl = $("testimonialRole");
  const dotsEl = $("testimonialDots");
  const carouselCard = $("testimonialCard");
  let slideIdx = 0;
  let autoTimer = 0;

  const renderSlide = (next) => {
    slideIdx = (next + TESTIMONIALS.length) % TESTIMONIALS.length;
    const t = TESTIMONIALS[slideIdx];
    quoteEl.textContent = `“${t.quote}”`;
    authorEl.textContent = t.author;
    roleEl.textContent = t.role;
    [...dotsEl.children].forEach((dot, i) => {
      const active = i === slideIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  if (dotsEl) {
    const frag = document.createDocumentFragment();
    TESTIMONIALS.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      dot.addEventListener("click", () => renderSlide(i));
      frag.appendChild(dot);
    });
    dotsEl.appendChild(frag);
  }

  const startAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => renderSlide(slideIdx + 1), 5000);
  };

  $("prevTestimonial")?.addEventListener("click", () => renderSlide(slideIdx - 1));
  $("nextTestimonial")?.addEventListener("click", () => renderSlide(slideIdx + 1));
  carouselCard?.addEventListener("mouseenter", () => clearInterval(autoTimer));
  carouselCard?.addEventListener("mouseleave", startAuto);

  renderSlide(0);
  startAuto();

  // Consultation modal & validation
  const modal = $("inquiryModal");
  const form = $("inquiryForm");
  const confirmBox = $("confirmationBox");
  const confirmSummary = $("confirmationSummary");
  const serviceSelect = $("service");
  const errorMap = Object.fromEntries(
    [...form.querySelectorAll(".error-msg")].map((el) => [el.dataset.errorFor, el])
  );
  let lastTrigger = null;

  const clearErrors = () => Object.values(errorMap).forEach((el) => { el.textContent = ""; });
  const setError = (key, msg) => { if (errorMap[key]) errorMap[key].textContent = msg; };

  const openModal = (service, trigger) => {
    lastTrigger = trigger || null;
    setNavOpen(false);
    clearErrors();
    form.hidden = false;
    confirmBox.hidden = true;
    if (service) {
      serviceSelect.value = [...serviceSelect.options].some((o) => o.value === service)
        ? service
        : "General Consultation";
    }
    modal.hidden = false;
    $("fullName").focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    lastTrigger?.focus();
    lastTrigger = null;
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) openModal(trigger.dataset.service, trigger);
  });

  $("closeModalBtn")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const fullName = $("fullName").value.trim();
    const email = $("email").value.trim();
    const phone = $("phone").value.replace(/\D/g, "");
    const service = serviceSelect.value;
    const brief = $("brief").value.trim();
    let ok = true;

    if (fullName.length < 2) { setError("fullName", "Please enter your full name."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Please enter a valid email address."); ok = false; }
    if (!/^\d{10}$/.test(phone)) { setError("phone", "Please enter a valid 10-digit phone number."); ok = false; }
    if (brief.length < 10) { setError("brief", "Please share at least 10 characters about your project."); ok = false; }
    if (!ok) return;

    const payload = { fullName, email, phone, serviceInterestedIn: service, projectBrief: brief, submittedAt: new Date().toISOString() };
    console.log("PrimaThink Consultation Inquiry:", JSON.stringify(payload, null, 2));

    form.hidden = true;
    confirmBox.hidden = false;
    confirmSummary.textContent = `Thanks, ${fullName}. We logged your ${service} inquiry and will reach out to ${email} shortly.`;
  });

  $("resetInquiryBtn")?.addEventListener("click", () => {
    form.reset();
    clearErrors();
    confirmBox.hidden = true;
    form.hidden = false;
    $("fullName").focus();
  });

  if ($("year")) $("year").textContent = String(new Date().getFullYear());
})();
