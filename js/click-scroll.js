
$(document).ready(function () {
    var currentPage = window.location.pathname.split("/").pop();

    // Handle default home page
    if (currentPage === "" || currentPage === "/") {
        currentPage = "index.html";
    }

    $('.navbar-nav .nav-link').each(function () {
        var linkPage = $(this).attr('href');

        if (linkPage === currentPage) {
            $('.navbar-nav .nav-link').removeClass('active');
            $(this).addClass('active');
        }
    });
});

