document.documentElement.classList.add("js");

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
});

// Nav border once scrolled
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Fade sections in as they scroll into view
const revealer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

// Highlight the nav link for the section on screen
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
const markActive = () => {
  const line = window.scrollY + window.innerHeight * 0.4;
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  let current = -1;
  sections.forEach((s, i) => { if (s && s.offsetTop <= line) current = i; });
  if (atBottom) current = sections.length - 1;
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
};
markActive();
window.addEventListener("scroll", markActive, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();
