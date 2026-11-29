const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let trigger;

document.querySelectorAll(".hero-img, .img-placeholder img, .section-img").forEach((img) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "screenshot-trigger";
    button.setAttribute("aria-label", `Enlarge screenshot: ${img.alt}`);
    button.setAttribute("aria-haspopup", "dialog");
    img.before(button);
    button.append(img);
    button.addEventListener("click", () => {
        trigger = button;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightbox.showModal();
    });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => trigger?.focus());
