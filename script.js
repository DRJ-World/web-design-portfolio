// Small progressive enhancements — the page works fully without JavaScript.
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal cards gently as they enter the viewport.
const cards = document.querySelectorAll(".card");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(14px)";
    card.style.transition = "opacity .45s ease, transform .45s ease, box-shadow .2s ease";
    io.observe(card);
  });
}
