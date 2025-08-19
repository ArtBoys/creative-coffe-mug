//section features
$(window).on('load', function() {
    function revealFeatures() {
        $('.feature').each(function() {
            let featureTop = $(this).offset().top;
            let scrollBottom = $(window).scrollTop() + $(window).height();
            if (scrollBottom > featureTop + 50) {
                $(this).addClass('revealed');
            }
        });
    }

    $(window).on('scroll resize', revealFeatures);
    revealFeatures();
});

//lightbox
$(document).ready(function() {
    $('a.gallery-item').click(function(e) {
        e.preventDefault();

        // pobranie src pełnego obrazka
        var imgSrc = $(this).attr('href');

        // tworzenie overlay lightbox
        var lightbox = `
      <div class="lightbox">
        <span class="close">&times;</span>
        <img src="${imgSrc}" alt="">
      </div>
    `;
        $('body').append(lightbox);
    });

    // zamykanie lightbox
    $('body').on('click', '.lightbox, .close', function() {
        $('.lightbox').remove();
    });
});

//validation contact form
$(document).ready(function() {
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        let valid = true;

        // Imię
        const name = $('#name').val().trim();
        if (name === '') {
            $('#name').addClass('error');
            $('#name').siblings('.error-msg').show();
            valid = false;
        } else {
            $('#name').removeClass('error');
            $('#name').siblings('.error-msg').hide();
        }

        // Email
        const email = $('#email').val().trim();
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
        if (!emailPattern.test(email)) {
            $('#email').addClass('error');
            $('#email').siblings('.error-msg').show();
            valid = false;
        } else {
            $('#email').removeClass('error');
            $('#email').siblings('.error-msg').hide();
        }

        // Wiadomość
        const message = $('#message').val().trim();
        if (message === '') {
            $('#message').addClass('error');
            $('#message').siblings('.error-msg').show();
            valid = false;
        } else {
            $('#message').removeClass('error');
            $('#message').siblings('.error-msg').hide();
        }

        // Sukces
        if (valid) {
            $('.form-success').fadeIn();
            $(this)[0].reset();
            setTimeout(() => $('.form-success').fadeOut(), 4000);
        }
    });

    // Ukrywanie błędów przy focus
    $('#contactForm input, #contactForm textarea').on('focus', function() {
        $(this).removeClass('error');
        $(this).siblings('.error-msg').hide();
    });
});



// Mobile menu toggle
$(document).ready(function() {
    const $toggle = $('.nav-toggle');
    const $menu = $('#primary-menu');

    $toggle.on('click', function() {
        $menu.toggleClass('show');
        // zmiana aria-expanded
        const expanded = $(this).attr('aria-expanded') === 'true';
        $(this).attr('aria-expanded', !expanded);
    });

    // Zamknięcie menu po kliknięciu linku po 2 sekundach
    $('#primary-menu a').on('click', function() {
        setTimeout(function() {
            $menu.removeClass('show');
            $toggle.attr('aria-expanded', false);
        }, 2000); // 2000ms = 2 sekundy
    });
});

