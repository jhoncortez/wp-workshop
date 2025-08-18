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
import { useSelect, dispatch } from '@wordpress/data';
import { useState } from '@wordpress/element';
import { createBlock } from '@wordpress/blocks';
// import { apiFetch } from '@wordpress/api-fetch';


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

const TEMPLATE = [
	[ 'jonny/static-carousel-2-item' ],
	[ 'jonny/static-carousel-2-item' ],
	[ 'jonny/static-carousel-2-item' ]
]
export default function Edit({attributes, setAttributes, clientId}) {

	const {
		autoplay,
		slidesToShow,
		infiniteLoop,
		populateFromPosts,
		maxPosts,
		postType
	} = attributes

	const [isLoading, setIsLoading] = useState(false)

	const { replaceInnerBlocks } = dispatch( 'core/block-editor' );

	const allowedBlocks = attributes.allowedBlocks

	const handleChangeAutoplay = (value) => {
		setAttributes({
			autoplay: value,
		})
	}
	const handleChangeInfiniteLoop = (value) => {
		setAttributes({
			infiniteLoop: value,
		})
	}
	const handleChangeSlidesToShow = (value) => {
		setAttributes({
			slidesToShow: value,
		})
	}

	const innerBlocksCount = useSelect(
		( select ) => {
			return select( 'core/block-editor' ).getBlockCount( clientId );
		}
	);

	const limitBLocks = () => {
		return innerBlocksCount < slidesToShow ? <InnerBlocks.ButtonBlockAppender /> : false
	}

	const blockProps = useBlockProps(
		{
			className: ` ${ innerBlocksCount < slidesToShow ? '' : 'limit-exceeded' }`,
		}
	);

	const fetchAndPopulate = async () => {

		setIsLoading(true);
		// setAttributes({
		// 	populateFromPosts: true
		// })
		// fetch from rest api and populate
		try {
			const params = {
				post_type: postType,
				post_per_page: maxPosts
			}
			const posts = await fetch(
				`/wp-json/carousel-2/v1/items?${Object.keys(params).map(key => `${key}=${params[key]}`).join('&')} `,
			)
			.then(response => response.json())

			console.log(posts);

			// populate
			const newBlocks = posts.map((post) => (
				createBlock(
					'jonny/static-carousel-2-item', 
					{title: post.title, image: post.image, description: post.description, link: post.link})
			));

			console.log(newBlocks)

			replaceInnerBlocks(clientId, newBlocks, false);

		} catch (error) {

			console.log(error);

		}
		setIsLoading(false)
	}


	return (
		

		
		<>
			<BlockControls>

				<ToolbarGroup>
					<ToolbarButton 
					icon="editor-insert-more" 
					label="Populate From Posts" 
					onClick={ fetchAndPopulate }
					disabled={ isLoading }
					 />
					
				</ToolbarGroup>

				</BlockControls>
			<InspectorControls>
				<p>Static Carousel 2 Options</p>

				<PanelBody title="Static Carousel 2 Options">
					<p>Carousel Options</p>
					<ToggleControl
						label="autoplay"
						checked={ autoplay }
						onChange={ handleChangeAutoplay }
					/>

					<RangeControl
						label="slidesToShow"
						value={ slidesToShow }
						onChange={ handleChangeSlidesToShow }
						min={ 1 }
						max={ 6 }
					/>
					{ innerBlocksCount >= slidesToShow && <Notice>Limit reached</Notice> }
					
					<ToggleControl
						label="Infinite Loop"
						checked={ infiniteLoop }
						onChange={ handleChangeInfiniteLoop }
					/>

				</PanelBody>

				{/* {populateFromPosts && <PanelBody title="Populate from posts">
					<p>Populate from posts</p>
					<ToggleControl
						label="Populate from posts"
						checked={ populateFromPosts }
						onChange={ handleChangePopulate }
					/>
				</PanelBody>} */}
			</InspectorControls>
			<div { ...blockProps }>
				{/* Max slides: { slidesToShow }
				Block count: { innerBlocksCount } */}
				<InnerBlocks allowedBlocks={ allowedBlocks } template={ TEMPLATE } renderAppender={ limitBLocks }  />
				{innerBlocksCount > slidesToShow && (
					<>
						<Notice>Limit reached</Notice>
						<p>Please remove some {innerBlocksCount - slidesToShow} blocks</p>
					</>
				)}
				{/* { __(
					'Static Carousel 2 – hello from the editor!',
					'static-carousel-2'
				) } */}
			</div>

			{/* {innerBlocksCount > slidesToShow && (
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
			)} */}
		</>
		
	);
}
