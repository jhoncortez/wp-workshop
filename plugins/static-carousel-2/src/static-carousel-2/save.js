/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InnerBlocks  } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save(
	{
		attributes,
	}
) {
	const {
		autoplay,
		slidesToShow,
		infiniteLoop,
	} = attributes
	return (
		<div { ...useBlockProps.save() } data-autoplay={autoplay} data-infinite-loop={infiniteLoop} data-slides-to-show={slidesToShow}>
			{/* autoplay={ autoplay },
			slidesToShow={ slidesToShow },
			infiniteLoop={ infiniteLoop }, */}
			<div className="swiper">
                <div className="swiper-wrapper">
                    <InnerBlocks.Content />
                </div>
                {/* Optional navigation buttons */}
                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
                {/* Optional pagination */}
                <div className="swiper-pagination"></div>
            </div>
			{/* { 'Static Carousel 2 – hello from the saved content!' } */}
		</div>
	);
}
