// Theme toggle (light/dark)
const themeToggle = document.getElementById("themeToggle");
const toggleThumb = themeToggle.querySelector(".toggle-thumb");
const htmlEl = document.documentElement;

function applyTheme(theme) {
  if (theme === "light") {
    htmlEl.setAttribute("data-theme", "light");
    toggleThumb.textContent = "☀️";
  } else {
    htmlEl.removeAttribute("data-theme");
    toggleThumb.textContent = "🌙";
  }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const isLight = htmlEl.getAttribute("data-theme") === "light";
  const newTheme = isLight ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("portfolio-theme", newTheme);
});

// Custom trailing cursor (dot + ring)
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Ring follows with lag (lerp)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Enlarge ring on hover over interactive elements
  const hoverTargets = document.querySelectorAll("a, button, .project-card, .skill-category, .cert-card");

  hoverTargets.forEach(el => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
  });

  // Hide cursor when it leaves the window
  document.addEventListener("mouseleave", () => {
    cursorDot.classList.add("hidden");
    cursorRing.classList.add("hidden");
  });
  document.addEventListener("mouseenter", () => {
    cursorDot.classList.remove("hidden");
    cursorRing.classList.remove("hidden");
  });
}

// Typewriter effect
const roles = ["CS Student", "Web Developer", "UI/UX Designer", "ML Engineer"];
const typewriterEl = document.getElementById("typewriter");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typewriterEl.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    typewriterEl.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, deleting ? 50 : 100);
}

typeLoop();

// Project filters
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate skill bars when the skills section reveals
      const bars = entry.target.querySelectorAll(".skill-bar-fill");
      if (bars.length) {
        bars.forEach(bar => {
          const target = bar.dataset.width;
          setTimeout(() => { bar.style.width = target; }, 150);
        });
      }
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// Contact form submission
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector(".form-submit");
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        formNote.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
        formNote.style.color = "#22C55E";
        contactForm.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      formNote.textContent = "Couldn't send right now — please email me directly instead.";
      formNote.style.color = "#EF4444";
    }

    submitBtn.textContent = "Send Message ↗";
    submitBtn.disabled = false;
  });
}

// Active nav highlight on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navAnchors.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

// Back to top button
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}