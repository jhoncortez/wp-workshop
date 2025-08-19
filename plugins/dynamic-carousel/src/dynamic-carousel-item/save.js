/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save({ attributes }) {
	const { title, description, image, link } = attributes

	const blockProps = useBlockProps.save(
		{ className: 'swiper-slide' }
	)
	return (
		<div { ...blockProps }>
			{ title && <h2>{ title }</h2> }
			{ description && <p>{ description }</p> }
			{ image && <img src={ `blob:${ image }` } /> }
			{ link && <a href={ link }>See more</a> }
			{/* { 'Dynamic Carousel Item – hello from the saved content!' } */}
		</div>
	);
}
