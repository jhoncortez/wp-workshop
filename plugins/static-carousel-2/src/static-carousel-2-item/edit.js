/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl, FormFileUpload } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({attributes, setAttributes}) {

	const {title, description, image} = attributes

	// console.log('title', title)
	// console.log('description', description)
	// console.log('image', image)

	const handleImageChange = (event) => {
		const imageUrl = event.target.files[0]
		setAttributes({image: URL.createObjectURL(imageUrl)})
	}

	const blockProps = useBlockProps();

	return (
		<>
		<InspectorControls>
			<PanelBody title={ __( 'Settings', 'static-carousel-2-item' ) }>
				<TextControl label={ __( 'Title', 'static-carousel-2-item' ) } value={title} onChange={title => setAttributes({title})} />
				<TextareaControl label={ __( 'Description', 'static-carousel-2-item' ) } value={description} onChange={description => setAttributes({description})} />
				<FormFileUpload label={ __( 'Image', 'static-carousel-2-item' ) } accept="image/*" __next40pxDefaultSize onChange={ handleImageChange }> Select Image </FormFileUpload>
			</PanelBody>
		</InspectorControls>

		<div { ...blockProps }>
			{title && <h2>{title}</h2>}
			{description && <p>{description}</p>}
			{image && <img src={image} />}
			{/* { __( 'Static Carousel 2 Item – hello from the editor!', 'static-carousel-2-item' ) } */}
		</div>
		
		</>
		
	);
}
