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
import { useBlockProps, InspectorControls, MediaUpload } from '@wordpress/block-editor';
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

	const { 
		image, 
		// imageUrl,
		title, 
		description 
	} = attributes

	const handleMediaUpload = (media) => {
						setAttributes({
						image: {
							title: media.title,
							filename: media.filename,
							url: media.url,
						},
						// imageUrl: media.url
						});
					}

	const handleRenderMediaUpload = ({ open }) => (
						<>
						<button onClick={open}>
							{image.url === ""
							? 'Upload Image'
							: 'Upload new Image'}
						</button>
						<p>
							{image.url === ""
							? ''
							: '(' + image.title + ')'}
						</p>
						</>
					)

	return (
		<>
		<InspectorControls>
			<PanelBody title={__("Item Settings", "jonny/post-carousel-item")} >
					<TextControl
                        value={ title }
                        label={ __(
                            'Title',
                            'jonny/post-carousel-item'
                        ) }
                        onChange={ (value) =>
                            setAttributes( {
                                title: value,
                            } )
                        }
                    />
					<TextareaControl
                        label="Description"
						help="Enter some description"
						value={ description }
						onChange={ ( value ) => 
                            setAttributes( {
                                description: value,
                            } ) 
						}

                    />
					{/* <FormFileUpload
						__next40pxDefaultSize
						accept="image/*"
						onChange={ ( event ) => setAttributes({imageUrl: URL.createObjectURL(event.currentTarget.files[0])})}
					>
						Upload Image
					</FormFileUpload> */}
					<MediaUpload
						onSelect={handleMediaUpload}
						multiple={false}
						render={handleRenderMediaUpload}
					/>
				</PanelBody>
		</InspectorControls>
		<div { ...useBlockProps() }>
			{ title && <h2>{title}</h2> }
			{ description && <p>{description}</p> }
			{ image && <img src={image.url} title={image.title} /> }
			{/* { imageUrl && <img src={imageUrl} /> } */}

			{/* { __( 'Post Carousel Item – hello from the editor!', 'post-carousel-item' ) } */}
		</div>
		</>
		
	);
}
