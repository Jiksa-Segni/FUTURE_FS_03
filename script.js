/* J'den Fitness Center — interactions */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "251960974023";
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Mobile menu ---- */
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    }
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (nav.classList.contains("open") && !event.target.closest(".site-header")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* ---- Header shadow on scroll ---- */
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Reveal on scroll ---- */
  const revealEls = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---- Active nav link while scrolling ---- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { spyObserver.observe(section); });
  }

  /* ---- Contact form: open WhatsApp with the message ---- */
  const form = document.getElementById("join-form");
  const statusEl = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      statusEl.classList.remove("error");

      if (!form.checkValidity()) {
        form.querySelectorAll("input, select, textarea").forEach(function (field) {
          field.classList.toggle("invalid", !field.checkValidity());
        });
        form.reportValidity();
        statusEl.textContent = "Please fill in your name, phone number and program.";
        statusEl.classList.add("error");
        return;
      }

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const interest = form.interest.value;
      const message = form.message.value.trim();

      let text = "Hello J'den Fitness Center! My name is " + name + ".";
      text += "\nPhone: " + phone;
      text += "\nI am interested in: " + interest;
      if (message) text += "\nMessage: " + message;

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");

      statusEl.textContent = "WhatsApp is opening. Send the message there to finish.";
      form.reset();
      form.querySelectorAll(".invalid").forEach(function (field) { field.classList.remove("invalid"); });
    });

    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.classList.toggle("invalid", !field.checkValidity());
      });
    });
  }
})();
