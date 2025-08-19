<?php
/**
 * Plugin Name:       Post Carousel
 * Description:       Post Carousel
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       posts-carousel
 *
 * @package Jonny
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
/**
 * Registers the block using a `blocks-manifest.php` file, which improves the performance of block type registration.
 * Behind the scenes, it also registers all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
 */
function jonny_posts_carousel_block_init() {
	/**
	 * Registers the block(s) metadata from the `blocks-manifest.php` and registers the block type(s)
	 * based on the registered block metadata.
	 * Added in WordPress 6.8 to simplify the block metadata registration process added in WordPress 6.7.
	 *
	 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
	 */
	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
		return;
	}

	/**
	 * Registers the block(s) metadata from the `blocks-manifest.php` file.
	 * Added to WordPress 6.7 to improve the performance of block type registration.
	 *
	 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
	 */
	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
	}
	/**
	 * Registers the block type(s) in the `blocks-manifest.php` file.
	 *
	 * @see https://developer.wordpress.org/reference/functions/register_block_type/
	 */
	$manifest_data = require __DIR__ . '/build/blocks-manifest.php';
	foreach ( array_keys( $manifest_data ) as $block_type ) {
		register_block_type( __DIR__ . "/build/{$block_type}" );
	}
}
add_action( 'init', 'jonny_posts_carousel_block_init' );

function get_carousel_suggested_items($request) {
	$params = $request->get_params();

	$post_type = $params['post_type'] ?? 'post';
	$numberposts = $params['numberposts'] ?? '10';

	$posts_data = get_posts(array(
  			'numberposts' => $numberposts,
  			'post_type'   => $post_type,
			'post_status' => 'publish'
	));

	$posts = array_map(function($post){
		
		$thumbnail_id = get_post_thumbnail_id( $post->ID ); // Use the post ID or leave empty for the current post
		$attachment_post = get_post( $thumbnail_id );
		// var_dump($attachment_post);
		// if ( $attachment_post ) {
		// 	$attachment_title = $attachment_post->post_title;
		// 	$attachment_caption = $attachment_post->post_excerpt;
		// 	// Access other properties of the attachment post object
		// }

		return array(
			'id' => $post->ID,
			'title' => $post->post_title,
			'description' => wp_trim_words($post->post_content, 20),
			'image' => array(
				'title'=> !is_null($attachment_post) ? $attachment_post->post_title : '',
				'filename'=>!is_null($attachment_post) ? $attachment_post->post_name : '',
				'url'=> get_the_post_thumbnail_url($post->ID, 'large')
			),
			'permalink' => get_the_permalink($post->ID)
		);
	}, $posts_data);

	return rest_ensure_response($posts);

}

add_action('rest_api_init', function() {
	register_rest_route('carousel/v1', '/items', [
		'method'=>'GET',
		'callback'=>'get_carousel_suggested_items',
    	'permission_callback' => '__return_true' // public route
	]);
});

function register_swipe_scripts(){
	wp_enqueue_script(
		'swipe-js',
		'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
		array(),
		'11.2.0',
		array(
		'strategy'  => 'defer',
		'in_footer' => true
		)
	);
	wp_enqueue_style( 
		'swipe-css', 
		'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', 
		array(), 
		'11.2.0');
}

add_action('wp_enqueue_scripts', 'register_swipe_scripts');