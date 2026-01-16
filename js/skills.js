
document.addEventListener("DOMContentLoaded", function() {
    const skillItems = document.querySelectorAll(".skill-item");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                // Add animation when card enters viewport
                entry.target.classList.add("show");
            } else {
                // Remove animation when card leaves viewport
                entry.target.classList.remove("show");
            }
        });
    }, {
        threshold: 0.2  // Trigger when 20% of the element is visible
    });

    skillItems.forEach(item => observer.observe(item));
});

