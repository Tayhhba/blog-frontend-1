// Simple helpers
const select = (s, ctx = document) => ctx.querySelector(s);
const selectAll = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

// Sticky header nav toggle (mobile)
const nav = select(".nav");
const navToggle = select(".nav-toggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });

  // Close on nav link click (mobile)
  nav.addEventListener("click", (e) => {
    if (e.target.matches("a")) {
      nav.classList.remove("is-open");
    }
  });
}

// Smooth scroll for internal buttons/links with data-scroll-target
selectAll("[data-scroll-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll-target");
    if (!target) return;
    const el = document.querySelector(target);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// IntersectionObserver for reveal animations
const revealEls = [
  ...selectAll(".reveal-from-bottom"),
  ...selectAll(".reveal-from-left"),
];

if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    },
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show all
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Lightweight tilt effect on cards
const tiltCards = selectAll("[data-tilt]");

tiltCards.forEach((card) => {
  const strength = 8;

  const handleMove = (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateX = ((y - midY) / midY) * -strength;
    const rotateY = ((x - midX) / midX) * strength;

    card.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(
      2,
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const reset = () => {
    card.style.transform = "";
  };

  card.addEventListener("mousemove", handleMove);
  card.addEventListener("mouseleave", reset);
});

// Newsletter form mock behavior
const form = select(".newsletter-form");
const emailInput = select("#email");
const successMsg = select(".form-success");

if (form && emailInput && successMsg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = emailInput.value.trim();
    if (!value) return;

    successMsg.textContent = "You’re in! Expect the next issue on Tuesday.";
    emailInput.value = "";

    // Subtle highlight on button
    const btn = form.querySelector("button[type='submit']");
    if (btn) {
      btn.classList.add("is-success");
      setTimeout(() => btn.classList.remove("is-success"), 1200);
    }
  });
}

// Dynamic year in footer
const yearSpan = select("#year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

