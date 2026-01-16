 document.getElementById("menu-toggle").addEventListener("click", function () {
            document.getElementById("nav-links").classList.toggle("show");
        });


          window.addEventListener('scroll', () => {
    const text = document.querySelector('.text-container');
    const image = document.querySelector('.image-container');

    // Get element position relative to viewport
    const textPosition = text.getBoundingClientRect().top;
    const imagePosition = image.getBoundingClientRect().top;

    const screenPosition = window.innerHeight;

    if (textPosition < screenPosition) {
      text.classList.add('animate-text');
    } else {
      text.classList.remove('animate-text');
    }

    if (imagePosition < screenPosition) {
      image.classList.add('animate-image');
    } else {
      image.classList.remove('animate-image');
    }
  });