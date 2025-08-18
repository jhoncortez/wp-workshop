<?php
/**
 * Plugin Name:       Static Carousel 2
 * Description:       Static Carousel 2
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       static-carousel-2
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
function jonny_static_carousel_2_block_init() {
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
add_action( 'init', 'jonny_static_carousel_2_block_init' );

function static_carousel_2_enqueue_scripts() {
    // Enqueue Swiper.js and styles
	wp_enqueue_script(
		'swiper-js',
		'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
		[],
		'11.2.10',
		true
	);
    wp_enqueue_style(
        'swiper-css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
        [],
        '11.2.10'
    );

    // Enqueue custom frontend script
    // wp_enqueue_script(
    //     'static-carousel-2-frontend',
    //     plugins_url('frontend.js', __FILE__),
    //     ['swiper-js'],
    //     '1.0.0',
    //     true
    // );"

}
add_action('wp_enqueue_scripts', 'static_carousel_2_enqueue_scripts');


function static_carousel_2_get_items($request) {

	// var_dump($request);
	$params = $request->get_params();
	$post_type = $params['post_type'] ?? 'carousel_item';
	$post_per_page = $params['post_per_page'] ?? 10;
	// fetch post from static-carousel-2/v1
	$posts = get_posts(array(
		'post_type' => $post_type,
		'posts_per_page' => $post_per_page,
		'post_status' => 'publish',
		'has_archive' => true
	));

	$data = array_map(function($post) {
		return array(
			'id' => $post->ID,
			'title' => $post->post_title,
			'description' => wp_trim_words($post->post_content, 20),
			'image' => get_the_post_thumbnail_url($post->ID, 'large'),
			'permalink' => get_the_permalink($post->ID)
		);
	}, $posts);
	return rest_ensure_response($data);
}

add_action(
	'rest_api_init', function() {
		register_rest_route(
			'carousel-2/v1',
			'/items',
			[
				'methods' => 'GET',
				'callback' => 'static_carousel_2_get_items',
				'permission_callback' => '__return_true', // Allow public access
			]
		);
	}
);

// carousel register post type to fill the carousel
function carousel_register_post_type() {
    $labels = array(
        'name'               => __( 'Carousel Items', 'static-carousel-2' ),
        'singular_name'      => __( 'Carousel Item', 'static-carousel-2' ),
        'menu_name'          => __( 'Carousel Items', 'static-carousel-2' ),
        'name_admin_bar'     => __( 'Carousel Item', 'static-carousel-2' ),
        'add_new'            => __( 'Add New', 'static-carousel-2' ),
        'add_new_item'       => __( 'Add New Carousel Item', 'static-carousel-2' ),
        'new_item'           => __( 'New Carousel Item', 'static-carousel-2' ),
        'edit_item'          => __( 'Edit Carousel Item', 'static-carousel-2' ),
        'view_item'          => __( 'View Carousel Item', 'static-carousel-2' ),
        'all_items'          => __( 'All Carousel Items', 'static-carousel-2' ),
        'search_items'       => __( 'Search Carousel Items', 'static-carousel-2' ),
        'not_found'          => __( 'No carousel items found.', 'static-carousel-2' ),
        'not_found_in_trash' => __( 'No carousel items found in Trash.', 'static-carousel-2' ),
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'carousel-item' ),
        'capability_type'    => 'post',
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => 20,
        'menu_icon'          => 'dashicons-images-alt2', // WordPress Dashicon for carousel
        'supports'           => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
        'show_in_rest'       => true, // Enable REST API support
    );

    register_post_type( 'carousel_item', $args );
}
add_action( 'init', 'carousel_register_post_type' );