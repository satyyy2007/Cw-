// CommerceWaale — shared script

// CommerceWaale WhatsApp number: country code + number, digits only
const WHATSAPP_NUMBER = "919311401074";

// Mobile menu toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
  });
}

// Highlight the current page in the nav
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === here) a.classList.add("active");
});

// Floating WhatsApp button + any [data-wa] links
document.querySelectorAll(".wa-float, [data-wa]").forEach((el) => {
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi CommerceWaale, I would like to know more about your courses."
  )}`;
  el.target = "_blank";
  el.rel = "noopener";
});

// Pre-select a course if the URL has ?course=CUET etc.
const params = new URLSearchParams(location.search);
const courseSelect = document.getElementById("course");
if (courseSelect && params.get("course")) {
  courseSelect.value = params.get("course");
}

// Enquiry / call-back form: validate, then open WhatsApp with the details filled in.
// This works on GitHub Pages because it needs no server.
const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;

    const check = (id, test) => {
      const input = document.getElementById(id);
      const field = input.closest(".field");
      const valid = test(input.value.trim());
      field.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
      return input.value.trim();
    };

    const name = check("name", (v) => v.length >= 2);
    const phone = check("phone", (v) => /^[6-9]\d{9}$/.test(v.replace(/\s|-/g, "")));
    const course = check("course", (v) => v !== "");
    const cls = document.getElementById("class").value;
    const mode = document.getElementById("type").value;
    const studyMode = document.getElementById("studymode").value;
    const courseLabel = document.getElementById("course").selectedOptions[0].text;
    const msg = document.getElementById("message").value.trim();

    if (!ok) return;

    const text =
      `Hi CommerceWaale,%0A` +
      `I'd like to ${mode === "Request a call back" ? "request a call back" : "make an enquiry"}.%0A%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Course: ${encodeURIComponent(courseLabel)}%0A` +
      (studyMode ? `Mode: ${encodeURIComponent(studyMode)}%0A` : "") +
      (cls ? `Class: ${encodeURIComponent(cls)}%0A` : "") +
      (msg ? `Message: ${encodeURIComponent(msg)}` : "");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
    document.querySelector(".form-success").style.display = "block";
    form.reset();
  });
}

// Footer year
const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();
