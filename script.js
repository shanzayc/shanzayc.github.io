// Light / dark theme toggle (the starting theme is set in <head> to avoid a flash)
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const syncTheme = () => {
  const dark = root.getAttribute("data-theme") === "dark";
  if (themeBtn) themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  if (themeColor) themeColor.setAttribute("content", dark ? "#1c1520" : "#fbf5ef");
};
syncTheme();
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncTheme();
  });
}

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

// Highlight the nav link for the section on screen (home page only)
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
if (navLinks.length) {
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
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
