
$(document).ready(function() {
    $(".home h2").hide().fadeIn(1500);
    $(".btn").hover(
        function() {
            $(this).css("transform", "scale(1.05)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );
     $("nav a").each(function() {
        if (this.href === window.location.href) {
            $(this).css("color", "#ffd166");
        }
    });
});
