const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const planSelect = document.getElementById("planSelect");
const inquiryForm = document.getElementById("inquiryForm");
const whatsappBtn = document.getElementById("whatsappBtn");
const formStatus = document.getElementById("formStatus");
const yearEl = document.getElementById("year");

// Set current year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme persistence
const savedTheme = localStorage.getItem("portfolio_theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
  });
}

// Mobile menu toggle
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.hasAttribute("hidden");
    if (isHidden) {
      mobileMenu.removeAttribute("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Pre-select package when clicking pricing buttons
document.querySelectorAll("[data-plan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosenPlan = btn.getAttribute("data-plan");
    if (planSelect && chosenPlan) {
      planSelect.value = chosenPlan;
    }
  });
});

function buildInquiryText() {
  const data = new FormData(inquiryForm);
  const name = (data.get("name") || "").toString().trim();
  const business = (data.get("business") || "").toString().trim();
  const plan = (data.get("plan") || "").toString().trim();
  const message = (data.get("message") || "").toString().trim();

  return {
    name,
    business,
    plan,
    message,
    body: [
      `Hi Pratyush,`,
      ``,
      `Name: ${name || "N/A"}`,
      `Business: ${business || "N/A"}`,
      `Package: ${plan}`,
      ``,
      `Project Details:`,
      `${message || "N/A"}`,
    ].join("\n"),
  };
}

// Submit via email (mailto)
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { business, plan, body } = buildInquiryText();
    const subject = encodeURIComponent(`Website Inquiry — ${business || plan}`);
    const encodedBody = encodeURIComponent(body);
    window.location.href = `mailto:pratyush.sh.00007@gmail.com?subject=${subject}&body=${encodedBody}`;
    if (formStatus) {
      formStatus.textContent = "Opening your email app with the pre-filled inquiry...";
    }
  });
}

// Open WhatsApp with pre-filled inquiry
if (whatsappBtn && inquiryForm) {
  whatsappBtn.addEventListener("click", () => {
    if (!inquiryForm.reportValidity()) return;
    const { body } = buildInquiryText();
    const url = `https://wa.me/919805904952?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (formStatus) {
      formStatus.textContent = "Opening WhatsApp with your pre-filled message...";
    }
  });
}
