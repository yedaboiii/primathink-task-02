(() => {
  "use strict";

  // 1. Mobile Navigation Toggle
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const primaryNav = document.getElementById("primaryNav");

  const closeMobileNav = () => {
    primaryNav.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  };

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      closeMobileNav();
    }
  });

  // 2. Interactive Process & Workflow Tabs
  const workflowData = {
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
  };

  const tabButtons = document.querySelectorAll(".tab-btn");
  const workflowPanel = document.getElementById("workflowPanel");
  const workflowTitle = document.getElementById("workflowTitle");
  const workflowDesc = document.getElementById("workflowDesc");
  let fadeTimeoutId = null;

  document.querySelector(".workflow-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;

    const key = btn.dataset.tab;
    const item = workflowData[key];
    if (!item) return;

    tabButtons.forEach((tab) => {
      const active = tab === btn;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    clearTimeout(fadeTimeoutId);
    workflowPanel.classList.add("is-fading");
    fadeTimeoutId = setTimeout(() => {
      workflowTitle.textContent = item.title;
      workflowDesc.textContent = item.desc;
      workflowPanel.classList.remove("is-fading");
    }, 140);
  });

  // 3. Filterable Services Grid
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  document.querySelector(".filter-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

    serviceCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });

  // 4. Client Testimonial Carousel (with hover pause)
  const testimonials = [
    {
      quote: "Recommend this team for Facebook & Instagram Ads Campaign. Happy with ROI!",
      author: "Kyle Brandon",
      role: "Marketing Head at Krazy Sa2, USA"
    },
    {
      quote: "PrimaThink rebuilt our web portal and streamlined inbound inquiries within the first month.",
      author: "Ananya Kulkarni",
      role: "Operations Director, Vidarbha Retail"
    },
    {
      quote: "Clear communication, dependable delivery timelines, and measurable organic search growth.",
      author: "Siddharth Joshi",
      role: "Founder, Nagpur Commerce Hub"
    }
  ];

  let activeSlide = 0;
  let sliderTimer = null;

  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const roleEl = document.getElementById("testimonialRole");
  const dotsContainer = document.getElementById("testimonialDots");
  const testimonialCard = document.getElementById("testimonialCard");

  const renderSlide = (index) => {
    activeSlide = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeSlide];
    quoteEl.textContent = `“${item.quote}”`;
    authorEl.textContent = item.author;
    roleEl.textContent = item.role;

    dotsContainer.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeSlide);
      dot.setAttribute("aria-selected", String(idx === activeSlide));
    });
  };

  testimonials.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to testimonial ${idx + 1}`);
    dot.addEventListener("click", () => renderSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const startAutoSlide = () => {
    stopAutoSlide();
    sliderTimer = setInterval(() => renderSlide(activeSlide + 1), 5000);
  };

  const stopAutoSlide = () => {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  };

  document.getElementById("prevTestimonial").addEventListener("click", () => renderSlide(activeSlide - 1));
  document.getElementById("nextTestimonial").addEventListener("click", () => renderSlide(activeSlide + 1));

  testimonialCard.addEventListener("mouseenter", stopAutoSlide);
  testimonialCard.addEventListener("mouseleave", startAutoSlide);

  renderSlide(0);
  startAutoSlide();

  // 5. Consultation Modal & Validation
  const modal = document.getElementById("inquiryModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const inquiryForm = document.getElementById("inquiryForm");
  const confirmationBox = document.getElementById("confirmationBox");
  const confirmationSummary = document.getElementById("confirmationSummary");
  const resetInquiryBtn = document.getElementById("resetInquiryBtn");
  const serviceSelect = document.getElementById("service");
  let lastFocusedTrigger = null;

  const clearErrors = () => {
    inquiryForm.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
  };

  const openModal = (preselectedService, triggerEl) => {
    lastFocusedTrigger = triggerEl || null;
    closeMobileNav();
    clearErrors();
    inquiryForm.hidden = false;
    confirmationBox.hidden = true;

    if (preselectedService) {
      const hasOption = Array.from(serviceSelect.options).some((opt) => opt.value === preselectedService);
      serviceSelect.value = hasOption ? preselectedService : "General Consultation";
    }

    modal.hidden = false;
    document.getElementById("fullName").focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      openModal(trigger.dataset.service, trigger);
    }
  });

  closeModalBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  const setError = (fieldName, message) => {
    const errorEl = inquiryForm.querySelector(`[data-error-for="${fieldName}"]`);
    if (errorEl) errorEl.textContent = message;
  };

  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.replace(/\D/g, "");
    const service = serviceSelect.value;
    const brief = document.getElementById("brief").value.trim();

    let isValid = true;

    if (fullName.length < 2) {
      setError("fullName", "Please enter your full name.");
      isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Please enter a valid email address.");
      isValid = false;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError("phone", "Please enter a valid 10-digit phone number.");
      isValid = false;
    }

    if (brief.length < 10) {
      setError("brief", "Please share at least 10 characters about your project.");
      isValid = false;
    }

    if (!isValid) return;

    const payload = {
      fullName,
      email,
      phone,
      serviceInterestedIn: service,
      projectBrief: brief,
      submittedAt: new Date().toISOString()
    };

    console.log("PrimaThink Consultation Inquiry:", JSON.stringify(payload, null, 2));

    inquiryForm.hidden = true;
    confirmationBox.hidden = false;
    confirmationSummary.textContent = `Thanks, ${fullName}. We logged your ${service} inquiry and will reach out to ${email} shortly.`;
  });

  resetInquiryBtn.addEventListener("click", () => {
    inquiryForm.reset();
    clearErrors();
    confirmationBox.hidden = true;
    inquiryForm.hidden = false;
    document.getElementById("fullName").focus();
  });

  // Footer Year
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();