/* ==========================================================================
   Portfolio scripts — Chuka-Abafor Kosisochukwu
   Plain (vanilla) JavaScript, no libraries.

   Contents
   1. Settings            ← contact form setup lives here
   2. Mobile navigation
   3. Smooth scrolling & active nav link
   4. Header shadow on scroll
   5. Project details (expand / collapse)
   6. Missing image fallback
   7. Contact form validation & sending
   8. Scroll reveal
   9. Footer year
   ========================================================================== */


/* ==========================================================================
   1. SETTINGS
   --------------------------------------------------------------------------
   FORM_ENDPOINT
     Leave empty ("") and the form will open the visitor's email app with
     their message already written, addressed to CONTACT_EMAIL.

     To receive messages directly (no email app needed), create a free form
     at https://formspree.io, copy its endpoint and paste it below, e.g.
       const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
     See README.md → "Configure the contact form".
   ========================================================================== */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "abaforceline098@gmail.com";


document.documentElement.classList.add("js");


/* ==========================================================================
   2. MOBILE NAVIGATION
   ========================================================================== */
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

function openMenu() {
  primaryNav.classList.add("is-open");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
  primaryNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}

function setupMobileNav() {
  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) { closeMenu(); } else { openMenu(); }
  });

  // Close when a link inside the menu is chosen
  primaryNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Close with the Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".site-header")) { closeMenu(); }
  });
}


/* ==========================================================================
   3. SMOOTH SCROLLING & ACTIVE NAV LINK
   CSS (scroll-behavior: smooth) does the scrolling. This part:
   - scrolls "#top" to the very top of the page
   - highlights MAIN or PROJECTS depending on where the visitor is
   ========================================================================== */
function setupSmoothScroll() {
  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "#top");
    });
  });
}

function updateActiveNavLink() {
  const projects = document.getElementById("projects");
  const contact = document.getElementById("contact");
  const marker = window.scrollY + window.innerHeight * 0.35;

  // PROJECTS is active while the Projects section is in view
  const inProjects = marker >= projects.offsetTop && marker < contact.offsetTop - 200;
  const current = inProjects ? "projects" : (window.scrollY < projects.offsetTop ? "top" : "");

  document.querySelectorAll(".primary-nav__link").forEach(function (link) {
    const isActive = link.dataset.nav === current;
    link.classList.toggle("is-active", isActive);
    if (isActive) { link.setAttribute("aria-current", "location"); }
    else { link.removeAttribute("aria-current"); }
  });
}


/* ==========================================================================
   4. HEADER SHADOW ON SCROLL
   ========================================================================== */
const siteHeader = document.getElementById("site-header");

function updateHeader() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
}


/* ==========================================================================
   5. PROJECT DETAILS (expand / collapse)
   Each "View Project Details" button controls the panel whose id is in
   its aria-controls attribute.
   ========================================================================== */
function toggleProjectDetails(button) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const project = button.closest(".project");
  const label = button.querySelector(".project__toggle-label");
  const willOpen = button.getAttribute("aria-expanded") !== "true";

  button.setAttribute("aria-expanded", String(willOpen));
  panel.hidden = !willOpen;
  project.classList.toggle("is-open", willOpen);
  label.textContent = willOpen ? "Hide Project Details" : "View Project Details";

  // When closing, bring the card back into view if it was scrolled past
  if (!willOpen && project.getBoundingClientRect().top < 0) {
    project.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function setupProjectDetails() {
  document.querySelectorAll(".project__toggle").forEach(function (button) {
    button.addEventListener("click", function () { toggleProjectDetails(button); });
  });
}


/* ==========================================================================
   6. MISSING IMAGE FALLBACK
   If a project screenshot file is not found, show a neat placeholder
   instead of a broken image. Text comes from the data-fallback attribute.
   ========================================================================== */
function showImageFallback(img) {
  const holder = img.parentElement;
  const message = document.createElement("div");
  message.className = "image-fallback";
  message.textContent = img.dataset.fallback || "Screenshot coming soon";
  message.setAttribute("role", "img");
  message.setAttribute("aria-label", img.alt);
  holder.classList.add("is-missing");
  img.replaceWith(message);
}

function setupImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      showImageFallback(img);
    } else {
      img.addEventListener("error", function () { showImageFallback(img); }, { once: true });
    }
  });
}


/* ==========================================================================
   7. CONTACT FORM VALIDATION & SENDING
   ========================================================================== */
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const fieldMessages = {
  name:    { valueMissing: "Please enter your name.", tooShort: "Please enter at least 2 characters." },
  email:   { valueMissing: "Please enter your email address.", typeMismatch: "Please enter a valid email address, e.g. name@example.com." },
  subject: { valueMissing: "Please add a subject.", tooShort: "Please enter at least 3 characters." },
  message: { valueMissing: "Please write a message.", tooShort: "Please write at least 10 characters." }
};

function getErrorMessage(field) {
  const messages = fieldMessages[field.name] || {};
  const v = field.validity;
  if (v.valueMissing) { return messages.valueMissing; }
  if (v.typeMismatch) { return messages.typeMismatch; }
  if (v.tooShort)     { return messages.tooShort; }
  return "";
}

function validateField(field) {
  // Treat whitespace-only input as empty
  if (field.value.trim() === "") { field.value = ""; }

  const message = field.checkValidity() ? "" : getErrorMessage(field);
  const wrapper = field.closest(".form-field");
  const errorEl = document.getElementById(field.getAttribute("aria-describedby"));

  wrapper.classList.toggle("has-error", message !== "");
  field.setAttribute("aria-invalid", String(message !== ""));
  errorEl.textContent = message;
  return message === "";
}

function setStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = "contact-form__status" + (type ? " is-" + type : "");
}

function openEmailApp(data) {
  const body = data.get("message") + "\n\n— " + data.get("name") + " (" + data.get("email") + ")";
  const url = "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(data.get("subject")) +
    "&body=" + encodeURIComponent(body);
  window.location.href = url;
  setStatus("Your email app should now open with your message ready to send. If it doesn't, please email " + CONTACT_EMAIL + " directly.", "success");
}

async function sendToEndpoint(data, submitButton) {
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  setStatus("", "");

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    });
    if (!response.ok) { throw new Error("Request failed: " + response.status); }

    contactForm.reset();
    setStatus("Thank you — your message has been sent. I'll get back to you soon.", "success");
  } catch (error) {
    setStatus("Sorry, your message couldn't be sent. Please try again or email " + CONTACT_EMAIL + " directly.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
  }
}

function handleFormSubmit(event) {
  event.preventDefault();

  const fields = contactForm.querySelectorAll(".form-field input, .form-field textarea");
  let firstInvalid = null;
  fields.forEach(function (field) {
    if (!validateField(field) && !firstInvalid) { firstInvalid = field; }
  });

  if (firstInvalid) {
    setStatus("Please check the highlighted fields.", "error");
    firstInvalid.focus();
    return;
  }

  const data = new FormData(contactForm);
  if (data.get("_gotcha")) { return; }   // spam trap was filled in

  if (FORM_ENDPOINT) {
    sendToEndpoint(data, contactForm.querySelector('button[type="submit"]'));
  } else {
    openEmailApp(data);
  }
}

function setupContactForm() {
  contactForm.addEventListener("submit", handleFormSubmit);

  // Re-check a field when the visitor leaves it, and live once it has an error
  contactForm.querySelectorAll(".form-field input, .form-field textarea").forEach(function (field) {
    field.addEventListener("blur", function () {
      if (field.value !== "") { validateField(field); }
    });
    field.addEventListener("input", function () {
      if (field.closest(".form-field").classList.contains("has-error")) { validateField(field); }
    });
  });
}


/* ==========================================================================
   8. SCROLL REVEAL — gentle fade-in of sections as they enter the screen
   ========================================================================== */
function setupReveal() {
  const targets = document.querySelectorAll(".section__grid, .projects__head, .project, .workflow, .contact");

  if (!("IntersectionObserver" in window)) { return; }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  targets.forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el);
  });
}


/* ==========================================================================
   9. FOOTER YEAR
   ========================================================================== */
function setCurrentYear() {
  document.getElementById("current-year").textContent = new Date().getFullYear();
}


/* ==========================================================================
   START
   ========================================================================== */
setupMobileNav();
setupSmoothScroll();
setupProjectDetails();
setupImageFallbacks();
setupContactForm();
setupReveal();
setCurrentYear();

updateHeader();
updateActiveNavLink();
window.addEventListener("scroll", function () {
  updateHeader();
  updateActiveNavLink();
}, { passive: true });
window.addEventListener("resize", updateActiveNavLink);
