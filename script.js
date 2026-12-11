$(document).ready(function () {

    // Welcome message
    alert("Welcome to My Personal Website!");

    // Smooth scrolling
    $("a").on("click", function () {
        $(this).css("transition", "0.3s");
    });

    // Hover effect for sections
    $("section").hover(
        function () {
            $(this).css("box-shadow", "0 5px 18px #0002");
        },
        function () {
            $(this).css("box-shadow", "0 3px 12px #0001");
        }
    );

    // Highlight current navigation page
    let currentPage = window.location.pathname.split("/").pop();

    $("nav a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).css({
                "background": "#3b82f6",
                "border-radius": "5px"
            });
        }
    });

});