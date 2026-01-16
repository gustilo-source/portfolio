document.addEventListener("DOMContentLoaded", function () {
  const image = document.querySelector(".image-container");
  const text = document.querySelector(".text-container");

  function handleScroll() {
    const trigger = window.innerHeight * 0.85;

    if (image) {
      const imgTop = image.getBoundingClientRect().top;
      const imgBottom = image.getBoundingClientRect().bottom;

      if (imgTop < trigger && imgBottom > 0) {
        image.classList.add("animate-image");
      } else {
        image.classList.remove("animate-image");
      }
    }

    if (text) {
      const textTop = text.getBoundingClientRect().top;
      const textBottom = text.getBoundingClientRect().bottom;

      if (textTop < trigger && textBottom > 0) {
        text.classList.add("animate-text");
      } else {
        text.classList.remove("animate-text");
      }
    }
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll(); // run on load
});