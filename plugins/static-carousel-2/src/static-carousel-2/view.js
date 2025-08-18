/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

/* eslint-disable no-console */
console.log( 'Hello World! (from jonny-static-carousel-2 block)' );
/* eslint-enable no-console */
// First, install Swiper as an npm dependency by running:
// npm install swiper

// Then, import Swiper and its styles in your index.js file:
// import Swiper, { Navigation, Pagination, Autoplay } from 'swiper';
// import 'swiper/swiper-bundle.css';

document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.swiper');

    carousels.forEach((carousel) => {
        const autoplay = carousel.parentElement.dataset.autoplay === 'true';
        const infiniteLoop = carousel.parentElement.dataset.infiniteLoop === 'true';
        const slidesToShow = carousel.parentElement.dataset.slidesToShow;

        new Swiper(carousel, {
            // slidesPerView: slidesToShow,
            loop: infiniteLoop,
            autoplay: autoplay ? { delay: 3000 } : false,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                type: 'bullets',
            },
        });
    });
});