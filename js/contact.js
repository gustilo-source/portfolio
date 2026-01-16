
  
  function handleSubmit(event) {
    event.preventDefault(); // Prevents the default form submission behavior

    // Retrieve form data
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // For demonstration purposes, log the form data to the console
    console.log("Form Submitted:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // Optionally, reset the form
    document.getElementById("contact-form").reset();

    // Provide user feedback
    alert("Thank you! Your message has been sent.");
  }

        document.getElementById("menu-toggle").addEventListener("click", function () {
            document.getElementById("nav-links").classList.toggle("show");
        });
 