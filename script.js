const header = document.getElementById("main-header");
const sections = document.querySelectorAll("main > section[id]");
const nav = document.getElementById("site-nav");
const navLinks = nav.querySelectorAll("a");
const burgerBtn = document.getElementById("burger-btn");

function updateNavigation() {
    header.classList.toggle("scrolled", window.scrollY > 50);
    let currentSection = "";
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 120) currentSection = section.id;
    });
    navLinks.forEach((link) => {
        const active = link.hash === `#${currentSection}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

function setMenuOpen(open) {
    burgerBtn.setAttribute("aria-expanded", String(open));
    burgerBtn.classList.toggle("open", open);
    nav.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
}

burgerBtn.addEventListener("click", () => setMenuOpen(!nav.classList.contains("open")));
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (!nav.classList.contains("open")) return;
        const section = document.getElementById(link.hash.slice(1));
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        setMenuOpen(false);
    });
});

header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        burgerBtn.focus();
    }
});
matchMedia("(max-width: 768px)").addEventListener("change", () => setMenuOpen(false));
header.classList.add("menu-ready");

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                target.classList.remove("reveal-pending");
                observer.unobserve(target);
            }
        });
    });
    document.querySelectorAll(".reveal").forEach((section) => {
        section.classList.add("reveal-pending");
        observer.observe(section);
    });
}
