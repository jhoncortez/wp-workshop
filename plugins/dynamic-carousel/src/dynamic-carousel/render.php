<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<?php 
	// var_dump( $attributes ); 
	// var_dump( $content ); 
	// var_dump( $block ); 
	$parsed_block = $block->parsed_block;
	$inner_blocks = $parsed_block['innerBlocks'];

    // Limit the inner blocks to the number specified in slidesToShow
    // Convert WP_Block_List to an array and limit the inner blocks
    if ( isset( $attributes['slidesToShow'] ) && is_numeric( $attributes['slidesToShow'] ) ) {
        $inner_blocks = array_slice( $inner_blocks, 0, (int) $attributes['slidesToShow'] );
    }
	// var_dump($inner_blocks);
	// ?>
<div <?php echo get_block_wrapper_attributes(); ?> data-slides-to-show="<?php echo $attributes['slidesToShow']; ?>" data-autoplay="<?php echo $attributes['autoplay']; ?>" data-infinite-loop="<?php echo $attributes['infiniteLoop']; ?>">
	

	<!-- Slider main container -->
	<div class="swiper">
	<!-- Additional required wrapper -->
	<div class="swiper-wrapper">
		<!-- Slides -->
		<?php  
		// echo wp_kses_post( $content );
		// Loop through the inner blocks if needed
		if ( ! empty( $inner_blocks ) ) {
            foreach ( $inner_blocks as $inner_block ) {
                // Render the inner block
				echo wp_kses_post( $inner_block['innerHTML'] ); //$inner_block['innerHTML']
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
	<div class="swiper-scrollbar"></div>
	</div>	
	
	<?php 
	// esc_html_e( 'Dynamic Carousel – hello from a dynamic block!', 'dynamic-carousel' );
	?>
</div>
