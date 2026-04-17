document.addEventListener("DOMContentLoaded", () => {

  function animateText() {
    const elements = document.querySelectorAll(
      ".carousel-caption h1, .carousel-caption h2, .carousel-caption h3, .carousel-caption h4, .carousel-caption h5, .carousel-caption h6, .carousel-caption p"
    );

    elements.forEach((text) => {
      const originalText = text.getAttribute("data-original");

      // Store original text only once
      if (!originalText) {
        text.setAttribute("data-original", text.textContent);
      }

      const letters = text.getAttribute("data-original").split("");

      text.innerHTML = letters
        .map((letter, index) => {
          if (letter === " ") return " ";
          return `<span style="animation-delay:${index * 0.03}s">${letter}</span>`;
        })
        .join("");
    });
  }

  // Run on page load
  animateText();

  // Run on carousel slide change
  $('#myCarousel').on('slid.bs.carousel', function () {
    animateText();
  });

});

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".animate-text");

  elements.forEach((text) => {
    const letters = text.textContent.split("");

    text.innerHTML = letters
      .map((letter, index) => {
        if (letter === " ") return " ";
        return `<span style="animation-delay:${index * 0.02}s">${letter}</span>`;
      })
      .join("");
  });
});

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-bar");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });