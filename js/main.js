$(document).ready(function () {
    const slider = $('.slider');
    const totalSlides = slider.children('.slick-item').length; // 現在の画像数を取得
    const requiredSlides = 5; // 最小スライド数

    // ダミー枠を追加
    if (totalSlides < requiredSlides) {
        const dummyCount = requiredSlides - totalSlides;

        for (let i = 0; i < dummyCount; i++) {
            const dummySlide = $('<div class="slick-item"><div class="dummy-frame"></div></div>');
            slider.append(dummySlide);
        }
    }
    // 画像の高さにダミー枠の高さを合わせる
    const firstImage = $('.slick-item img').first();
    if (firstImage.length > 0) {
        const imageHeight = firstImage.height();
        $('.dummy-frame').css('height', imageHeight + 'px');
    }

    // Slick.jsを初期化   
    $('.slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        dots: true,
        arrows: true,
        prevArrow: $('.prev-arrow'),
        nextArrow: $('.next-arrow'),
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]

    });

    // モーダルの表示
    $('.modal-trigger').on('click', function () {
        const imgSrc = $(this).attr('src');
        $('#modal-img').attr('src', imgSrc);
        $('.simple-modal').fadeIn();

    });

    // モーダルの非表示
    $('.simple-modal').on('click', function () {
        $(this).fadeOut(); // モーダルを非表示
    });
});

$(window).on('load', function () {
    const firstImage = $('.slick-item img').first();
    const imageHeight = firstImage.height();

    // ダミー枠に画像の高さを適用
    $('.dummy-frame').css('height', imageHeight + 'px');
});