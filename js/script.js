$(function () {
    
    //Tabs: show the first panel, hide the resst
    $(".tab-panel").hide();
    $(".tab-panel").first().show();

    $(".tab-button").click(function() {
        $(".tab-button").removeClass("tab-active");
        $(this).addClass("tab-active");

        $(".tab-panel").hide();
        $("#" + $(this).data("tab")).show();
    });
});


// FAQ accordion: open and close the answer under the question
$(".faq-question").click(function () {
    $(this).next(".faq-answer").slideToggle();
    $(this).toggleClass("faq-open");
}); 