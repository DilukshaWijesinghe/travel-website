$(document).ready(function(){

    // Parallax scroll effect
$(window).on('scroll', function() {
    let scrollTop = $(this).scrollTop();
    $('.parallax-bg').css('transform', 'translateY(' + scrollTop * 0.4 + 'px)');
});

    // Smooth scrolling
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if(target.length){
            event.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top
            }, 1000);
        }
    });

    // Contact form alert
    $('#contactForm').on('submit', function(e){
        e.preventDefault();
        alert('Thank you! Your message has been sent.');
        $(this).trigger('reset');
    });

    // Slick carousel
    $('.destinations-carousel').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        dots: true,
        arrows: true,
        centerMode: true,
        centerPadding: '0px',
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 1 } }
        ]
    });

    // AOS animations
    AOS.init({
        duration: 1000,
        once: true
    });
});
