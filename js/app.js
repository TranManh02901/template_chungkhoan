// var lazyLoadInstance = new LazyLoad({
// });

// them affix vao header khi scroll
var affix = $('.header');
$(window).scroll(function () {
    if ($(window).scrollTop() > 100) {
        affix.addClass('affix');
    } else {
        affix.removeClass('affix');
    }
});

// hien thi nut back to top 
var scroll = $('.to_top');
$(window).scroll(function () {
    if ($(window).scrollTop() > 100) {
        scroll.addClass('scroll');
    } else {
        scroll.removeClass('scroll');
    }
});

// scroll to top
var btn = $('.to_top');
btn.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, '300');
});

// set height
if (window.innerWidth > 767) {
    var dv_height = 0;
    $('.dv_height').each(function () {
        if (dv_height < $(this).height()) {
            dv_height = $(this).height();
        };
    });
    $('.dv_height').height(dv_height);
}

// lazy 
document.addEventListener("touchstart", function () {
    $(".lazy_img").attr("src", function () {
        return $(this).attr("data-img");
    });
    $(".lazy_bg").attr("style", function () {
        return $(this).attr("data-bg");
    });
}, { once: true });
document.addEventListener("mouseover", function () {
    $(".lazy_bg").attr("style", function () {
        return $(this).attr("data-bg");
    });
    $(".lazy_img").attr("src", function () {
        return $(this).attr("data-img");
    });
}, { once: true });

// open menu mobile 
let menu_box = $(".mbmenu_box");
let overlay = $(".overlay");
$(".mb_open").click(function () {
    menu_box.toggleClass("active");
});


$(".search_btn").click(function () {
    $(".search_btn").toggleClass("active");
    $(".search_box").toggleClass("active");
});

// cong nghe 
let cn1 = $(".cn_hover1");
let cn2 = $(".cn_hover2");
let cn3 = $(".cn_hover3");
let cn4 = $(".cn_hover4");
$(".cn_hover_to1").click(function () {
    cn1.removeClass("active");
    cn2.removeClass("active");
    cn3.removeClass("active");
    cn4.removeClass("active");
    cn1.addClass("active");
});
$(".cn_hover_to2").click(function () {
    cn1.removeClass("active");
    cn2.removeClass("active");
    cn3.removeClass("active");
    cn4.removeClass("active");
    cn2.addClass("active");
});
$(".cn_hover_to3").click(function () {
    cn1.removeClass("active");
    cn2.removeClass("active");
    cn3.removeClass("active");
    cn4.removeClass("active");
    cn3.addClass("active");
});
$(".cn_hover_to4").click(function () {
    cn1.removeClass("active");
    cn2.removeClass("active");
    cn3.removeClass("active");
    cn4.removeClass("active");
    cn4.addClass("active");
});

// owlCarousel 
var nav_prev = `<svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1L1 8.5L8 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
var nav_next = `<svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 1L8 8.5L1 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

$('.banner_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: false,
    dots: true,
    responsive: {
        0: {
            items: 1,
        }
    }
})

$('.news_featured_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: true,
    dots: false,
    navText: [nav_prev, nav_next,
    ],
    responsive: {
        0: {
            items: 1,
        },
        767: {
            items: 2,
        },
        1200: {
            items: 4,
        }
    }
})

$('.hddv_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: true,
    dots: false,
    navText: [nav_prev, nav_next,
    ],
    responsive: {
        0: {
            items: 1,
        },
        767: {
            items: 2,
        },
        1200: {
            items: 4,
        }
    }
})

$('.stat_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: false,
    dots: false,
    navText: [nav_prev, nav_next,
    ],
    responsive: {
        0: {
            items: 1,
        },
        767: {
            items: 2,
        },
        1200: {
            items: 4,
        }
    }
})

$('.qhbot_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: false,
    dots: false,
    navText: [nav_prev, nav_next,
    ],
    responsive: {
        0: {
            items: 1,
        },
        767: {
            items: 2,
        },
        1200: {
            items: 4,
        }
    }
})

//slider-product
const sliderProduct = $(".product-img-owl");
const dotsImage = $(".product-dots .dots-item");

dotsImage.click(function () {
    var index = $(this).index();
    console.log(index);
    sliderProduct.trigger("to.owl.carousel", [index, 500, true]);
    dotsImage.removeClass("focus");
    $(this).addClass("focus");
});
sliderProduct.on("changed.owl.carousel", function (e) {
    console.log(e.item.index);
    dotsImage.removeClass("focus");
    dotsImage.eq(e.item.index).addClass("focus");
});

sliderProduct.on("changed.owl.carousel", function (e) {
    console.log(e.item.index);
});

$('.product-img-owl').owlCarousel({
    loop: false,
    margin: 10,
    nav: false,
    dots: false,
    responsive: {
        0: {
            items: 1
        },
    }
})

// paginate nav
$('.pagination-box first').html(
    `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 5.5L5.83333 5.96046e-08L7 1.1L2.33333 5.5L7 9.9L5.83333 11L0 5.5Z" fill="currentColor"/>
    </svg>
    `
);
$('.pagination-box .last').html(
    `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 5.5L1.16667 5.96046e-08L-2.98023e-08 1.1L4.66667 5.5L-2.98023e-08 9.9L1.16667 11L7 5.5Z" fill="currentColor"/>
    </svg>
    `
);