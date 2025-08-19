<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
// var_dump($attributes);
// print_r($block);
$inner_blocks = $block->parsed_block['innerBlocks'];
// var_dump($parsed_inner_blocks);

// limiting the innerblocks to slides to show value
if(!empty($inner_blocks) && isset( $attributes['slidesToShow'] ) && is_numeric( $attributes['slidesToShow'] ) ){
	$inner_blocks = array_slice($inner_blocks, 0 ,(int) $attributes['slidesToShow']);
}

// var_dump($inner_blocks);

?>
<div <?php echo get_block_wrapper_attributes(); ?> data-infinite-loop="<?php echo $attributes['infiniteLoop']; ?>" data-autoplay="<?php echo $attributes['autoplay']; ?>">

	<!-- Slider main container -->
	<div class="swiper">
		<!-- Additional required wrapper -->
		<div class="swiper-wrapper">
			<!-- Slides -->
			<?php
				// esc_html_e( 'Post Carousel – hello from a dynamic block!', 'posts-carousel' ); 
				if(!empty($inner_blocks)) {
					foreach($inner_blocks as $child) {
						echo wp_kses_post($child['innerHTML']);
					}
				}
			?>
		</div>
		<!-- If we need pagination -->
		<div class="swiper-pagination"></div>

		<!-- If we need navigation buttons -->
		<div class="swiper-button-prev"></div>
		<div class="swiper-button-next"></div>

		<!-- If we need scrollbar -->
		<!-- <div class="swiper-scrollbar"></div> -->
	</div>
</div>
