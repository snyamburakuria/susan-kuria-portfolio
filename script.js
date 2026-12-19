const header = document.querySelector(".site-header");
const menuBtn = document.getElementById("menubtn");
const navLinks = document.getElementById("navlinks");

function setMenuOpen(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "✕" : "☰";
}

menuBtn.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuBtn.focus();
  }
});

// Sticky header shadow
window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  },
  { passive: true }
);

// Active section link highlighting
const sectionLinks = Array.from(navLinks.querySelectorAll('a[href^="#"]:not(.btn)'));
const sections = sectionLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          sectionLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// Gentle scroll-reveal animations
const revealNodes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealNodes.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("visible"));
}

// Copy email button
const copyEmailBtn = document.getElementById("copyEmail");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "snyambura.kuria@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Build enquiry message for Email or WhatsApp
const enquiryForm = document.getElementById("enquiry");
const whatsappBtn = document.getElementById("whatsappSubmit");

function formatEnquiryMessage(formData) {
  return [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Company: ${formData.get("company") || "Not supplied"}`,
    `Engagement: ${formData.get("type")}`,
    `Budget: ${formData.get("budget") || "Prefer to discuss"}`,
    "",
    "Project details:",
    formData.get("details"),
  ].join("\n");
}

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(enquiryForm);
  const body = formatEnquiryMessage(formData);
  const subject = encodeURIComponent(`Project enquiry — ${formData.get("name")}`);
  window.location.href = `mailto:snyambura.kuria@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
});

if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    if (!enquiryForm.reportValidity()) return;
    const formData = new FormData(enquiryForm);
    const text = `Hello Susan, here is a project enquiry via mouldershub.com:\n\n${formatEnquiryMessage(formData)}`;
    window.open(`https://wa.me/254729251762?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}
