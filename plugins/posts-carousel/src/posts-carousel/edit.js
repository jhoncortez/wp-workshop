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
import { PanelBody, RangeControl, ToggleControl, ToolbarGroup, ToolbarButton } from '@wordpress/components';
import { useSelect, dispatch } from "@wordpress/data"
import { useState } from "@wordpress/element"
import { createBlock } from "@wordpress/blocks"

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
		["jonny/post-carousel-item"], 
		["jonny/post-carousel-item"], 
		["jonny/post-carousel-item"]
	]

export default function Edit({attributes, setAttributes, clientId}) {

	const {autoplay, slidesToShow, infiniteLoop} = attributes

	const [loading, setLoading] = useState(false)

	const { replaceInnerBlocks } = dispatch('core/block-editor')

	const innerBlocksCount = useSelect((select) => {
		return select('core/block-editor').getBlockCount(clientId)
	} )

	const limitedReached = () => {
		return innerBlocksCount < slidesToShow ? <InnerBlocks.ButtonBlockAppender /> : false
	}

	// const fetchAndPopulate = useCallback((orderDetails) => {
	// 	post('/product/' + productId + '/buy', {
	// 	referrer,
	// 	orderDetails,
	// 	});
	// }, [productId, referrer]);
	const fetchAndPopulate = async () => {
		setLoading(true);
		// alert('lets populate')

		const paramsObject = {
			post_type: 'post',
			numberofposts: 10
		};

		const urlParams = new URLSearchParams(paramsObject);
		
		try {
			// fetch
			const posts = await fetch('/wp-json/carousel/v1/items?' + urlParams.toString()).then(response=>response.json())

			// populate

			const newBlock = posts.map(post =>(
				createBlock(
					'jonny/post-carousel-item',
					{
						title: post.title,
						description: post.description,
						image: {
							title: post.image.title,
							filename: post.image.filename,
							url: post.image.url
						}
					}
				)
			))

			replaceInnerBlocks(clientId, newBlock)

		} catch (error) {
			console.log(error)
		}
		setLoading(false);
	}
	return (
		<>
		<BlockControls>
			<ToolbarGroup>
                <ToolbarButton icon="update" label={__("Populate from post", "jonny/posts-carousel")} onClick={fetchAndPopulate} />
            </ToolbarGroup>
		</BlockControls>
			<InspectorControls>
				<PanelBody title={__("Slider Options", "jonny/posts-carousel")} >
					<ToggleControl
                        checked={ autoplay }
                        label={ __(
                            'Auto Play',
                            'jonny/posts-carousel'
                        ) }
                        onChange={ (value) =>
                            setAttributes( {
                                autoplay: value,
                            } )
                        }
                    />
					<ToggleControl
                        checked={ infiniteLoop }
                        label={ __(
                            'Infinite Loop',
                            'jonny/posts-carousel'
                        ) }
                        onChange={ (value) =>
                            setAttributes( {
                                infiniteLoop: value,
                            } )
                        }
                    />
					<RangeControl 
						label={ __(
                            'Slides to Show',
                            'jonny/posts-carousel'
                        ) }
						value={ slidesToShow }
						onChange={ ( value ) => setAttributes({slidesToShow: value}) }
						min={ 1 }
						max={ 6 } 
						/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps({
				className: innerBlocksCount > slidesToShow ? 'limit-exceeded' : ''
			}) }>
				{
					`	Auto Play: ${autoplay} 
						Infinite Loop: ${infiniteLoop}
						Slides to Show: ${slidesToShow}
						InnerBlocks count: ${innerBlocksCount}
					`
				}
				<InnerBlocks allowedBlocks={attributes.allowedBlocks} template={TEMPLATE} renderAppender={limitedReached} />

				{loading  && <p>Loading....</p>}

				{innerBlocksCount > slidesToShow && (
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
