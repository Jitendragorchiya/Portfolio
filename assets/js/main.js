// loader js 
jQuery(document).ready(function(){
    jQuery(".loader").show();
    jQuery("#root").hide();

    setTimeout(function () {
        jQuery(".loader").fadeOut();
        jQuery("#root").fadeIn();
    }, 1000);



   
})



function toggleMenu() {
    document.querySelector(".header-nav-bar").classList.toggle("active");
    document.querySelector(".show-menu").classList.toggle("active");
}

