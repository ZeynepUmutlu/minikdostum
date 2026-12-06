(function ($) {
    "use strict";

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 40) {
            $('.navbar').addClass('sticky-top');
        } else {
            $('.navbar').removeClass('sticky-top');
        }
    });

    // Dropdown davranışı (Bootstrap 5 uyumlu temiz yapı + geri dönüş sıfırlama)
    $(document).ready(function () {
        function resetDropdownStates() {
            $('.navbar .dropdown').each(function () {
                var $dd = $(this);
                var toggleEl = $dd.find('.dropdown-toggle').get(0);
                if (toggleEl && typeof bootstrap !== "undefined" && bootstrap.Dropdown) {
                    var inst = bootstrap.Dropdown.getInstance(toggleEl);
                    if (inst) {
                        inst.hide();
                    }
                }
                $dd.removeClass('show');
                $dd.find('.dropdown-menu').removeClass('show');
                $dd.find('.dropdown-toggle').attr('aria-expanded', 'false');
            });
        }

        function bindDesktopHover() {
            $('.navbar .dropdown').off('mouseenter.mdHover mouseleave.mdHover');

            if ($(window).width() >= 992 && typeof bootstrap !== "undefined" && bootstrap.Dropdown) {
                $('.navbar .dropdown').on('mouseenter.mdHover', function () {
                    var toggleEl = $(this).find('.dropdown-toggle').get(0);
                    if (toggleEl) {
                        bootstrap.Dropdown.getOrCreateInstance(toggleEl).show();
                    }
                }).on('mouseleave.mdHover', function () {
                    var toggleEl = $(this).find('.dropdown-toggle').get(0);
                    if (toggleEl) {
                        var inst = bootstrap.Dropdown.getInstance(toggleEl);
                        if (inst) {
                            inst.hide();
                        }
                    }
                });
            }
        }

        resetDropdownStates();
        bindDesktopHover();

        // Tarayıcı geri/ileri butonlarıyla dönüldüğünde menü durumlarını sıfırla
        window.addEventListener('pageshow', function () {
            resetDropdownStates();
            bindDesktopHover();
        });

        $(window).on('resize.mdHover', function () {
            resetDropdownStates();
            bindDesktopHover();
        });

        // Mobilde bir dropdown'a tıklandığında diğer açık dropdown'ları kapat
        $(document).on('show.bs.dropdown', '.navbar .dropdown', function () {
            var currentEl = this;
            $('.navbar .dropdown').each(function () {
                if (this === currentEl) return;
                var toggleEl = $(this).find('.dropdown-toggle').get(0);
                if (toggleEl && typeof bootstrap !== "undefined" && bootstrap.Dropdown) {
                    var inst = bootstrap.Dropdown.getInstance(toggleEl);
                    if (inst) {
                        inst.hide();
                    }
                }
                $(this).removeClass('show');
                $(this).find('.dropdown-menu').removeClass('show');
                $(this).find('.dropdown-toggle').attr('aria-expanded', 'false');
            });
        });

        // Mobilde alt menüdeki bir bağlantıya tıklandığında menüyü toparla
        $(document).on('click', '.navbar .dropdown-menu a.dropdown-item', function () {
            if ($(window).width() < 992) {
                resetDropdownStates();
                var collapseEl = document.getElementById('navbarCollapse');
                if (collapseEl && typeof bootstrap !== "undefined" && bootstrap.Collapse) {
                    var colInst = bootstrap.Collapse.getInstance(collapseEl);
                    if (colInst && collapseEl.classList.contains('show')) {
                        colInst.hide();
                    }
                }
            }
        });
    });

    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });

        $('#videoModal').on('shown.bs.modal', function () {
            if ($videoSrc) {
                $("#video").attr('src', $videoSrc + "?autoplay=1&modestbranding=1&showinfo=0");
            }
        });

        $('#videoModal').on('hide.bs.modal', function () {
            if ($videoSrc) {
                $("#video").attr('src', $videoSrc);
            }
        });
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Team carousel
    if ($(".team-carousel").length && typeof $.fn.owlCarousel === "function") {
        $(".team-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1000,
            margin: 45,
            dots: false,
            loop: true,
            nav: true,
            navText: [
                '<i class="bi bi-arrow-left"></i>',
                '<i class="bi bi-arrow-right"></i>'
            ],
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 3 },
                1200: { items: 4 }
            }
        });
    }

    // Testimonials carousel
    if ($(".testimonial-carousel").length && typeof $.fn.owlCarousel === "function") {
        $(".testimonial-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1000,
            items: 1,
            dots: false,
            loop: true,
            nav: true,
            navText: [
                '<i class="bi bi-arrow-left"></i>',
                '<i class="bi bi-arrow-right"></i>'
            ]
        });
    }

})(jQuery);