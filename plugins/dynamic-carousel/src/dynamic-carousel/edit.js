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
import { useBlockProps, InnerBlocks, InspectorControls, BlockControls } from '@wordpress/block-editor';
import { PanelBody, ToggleControl, RangeControl, Notice, ToolbarGroup, ToolbarButton } from '@wordpress/components';
import {  useSelect, dispatch } from '@wordpress/data';
import { useState } from '@wordpress/element';
import { createBlock } from '@wordpress/blocks';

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
export default function Edit({ attributes , setAttributes , clientId}) {
	const {
		slidesToShow,
		autoplay,
		infiniteLoop
	} = attributes;

	const [loading , setLoading] = useState(false)

	const { replaceInnerBlocks } = dispatch( 'core/block-editor' );

	const handleSlidesToShow = (value) => {
		setAttributes({slidesToShow: value})
	}

	const handleAutoPlay = (value) => {
		setAttributes({autoplay: value})
	}

	const handleInfiniteLoop = (value) => {
		setAttributes({infiniteLoop: value})
	}

	const TEMPLATE = [
		[ 'jonny/dynamic-carousel-item' ],
		[ 'jonny/dynamic-carousel-item' ],
		[ 'jonny/dynamic-carousel-item' ]
	]

	const innerBlockCount = useSelect( ( select ) => {
		return select( 'core/block-editor' ).getBlockCount( clientId )
	})

	const limitBLocks = () => {
		return innerBlockCount < slidesToShow ? <InnerBlocks.ButtonBlockAppender /> : false
	} 

	const fetchAndPopulate = async () => {
		setLoading(true)

		try {
			// fetch from rest api and populate	
			const posts = await fetch(
				'/wp-json/carousel/v1/items',
			).then(response => response.json())

			// create new child blocks
			const newBlocks = posts.map((post) => (
				createBlock(
					'jonny/dynamic-carousel-item', 
					{title: post.title, image: post.image, description: post.description, link: post.link})
				)
			);
			replaceInnerBlocks(clientId, newBlocks);
		}
		catch (error) {
			console.log(error)
		}
	}

	return (
		<>
		<BlockControls>
			<ToolbarGroup>
				<ToolbarButton icon="update" onClick={fetchAndPopulate} />
			</ToolbarGroup>
		</BlockControls>
		
			<InspectorControls>
				<PanelBody title={ __( 'Carousel Settings', 'dynamic-carousel' ) }>
					<RangeControl label={ __( 'Slides To Show', 'dynamic-carousel' ) } value={slidesToShow} onChange={handleSlidesToShow} min={1} max={6} />
					<ToggleControl label={ __( 'Autoplay', 'dynamic-carousel' ) } checked={autoplay} onChange={handleAutoPlay} />
					<ToggleControl label={ __( 'Infinite Loop', 'dynamic-carousel' ) } checked={infiniteLoop} onChange={handleInfiniteLoop} />
				</PanelBody>
			</InspectorControls>
		
			<div { ...useBlockProps(
				{ className: innerBlockCount > slidesToShow ? ' limit-exceeded ' : ''}
			) }>

				{/* { innerBlockCount }
				{ slidesToShow } */}
				<InnerBlocks allowedBlocks={ attributes.allowedBlocks } template={ TEMPLATE } renderAppender={ limitBLocks } />
				{/* { innerBlockCount > slidesToShow && <Notice> Please remove { innerBlockCount - slidesToShow } { innerBlockCount === 1 ? 'block' : 'blocks' } </Notice> } */}
				{/* { __(
					'Dynamic Carousel – hello from the editor!',
					'dynamic-carousel'
				) } */}
				{innerBlockCount > slidesToShow && (
				<style>
					{`
						.limit-exceeded  .wp-block {
							display: none !important;
						}
						.limit-exceeded .wp-block:nth-child(-n+${slidesToShow}) {
							display: block !important;
						}
					`}
				</style>
			)}
			</div>
		
		</>
		
	);
}
