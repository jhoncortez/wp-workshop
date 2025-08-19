<?php
/**
 * Plugin Name:       Dynamic Carousel
 * Description:       Dynamic Carousel
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       dynamic-carousel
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
function jonny_dynamic_carousel_block_init() {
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
add_action( 'init', 'jonny_dynamic_carousel_block_init' );

function register_swipe_scripts(){
	wp_enqueue_script(
		'swiper-js',
		'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
		[],
		'11.2.10',
		true );
	wp_enqueue_style(
		'swiper-css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
		[],
		'11.2.10'
	);
}
add_action('wp_enqueue_scripts', 'register_swipe_scripts');	

function register_carousel_items_post_type() {

	$labels = array(
		'name'                  => _x( 'Items', 'Post Type General Name', 'text_domain' ),
		'singular_name'         => _x( 'Item', 'Post Type Singular Name', 'text_domain' ),
		'menu_name'             => _x( 'Items', 'Admin Menu text', 'text_domain' ),
		'name_admin_bar'        => _x( 'Item', 'Add New on Toolbar', 'text_domain' ),
		'archives'              => __( 'Item Archives', 'text_domain' ),
		'attributes'            => __( 'Item Attributes', 'text_domain' ),
		'parent_item_colon'     => __( 'Parent Item:', 'text_domain' ),
		'all_items'             => __( 'All Items', 'text_domain' ),
		'add_new_item'          => __( 'Add New Item', 'text_domain' ),
		'add_new'               => __( 'Add New', 'text_domain' ),
		'new_item'              => __( 'New Item', 'text_domain' ),
		'edit_item'             => __( 'Edit Item', 'text_domain' ),
		'update_item'           => __( 'Update Item', 'text_domain' ),
		'view_item'             => __( 'View Item', 'text_domain' ),
		'view_items'            => __( 'View Items', 'text_domain' ),
		'search_items'          => __( 'Search Items', 'text_domain' ),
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
		'menu_icon'          => 'dashicons-format-image',
		'supports'           => array( 'title', 'editor', 'author', 'thumbnail', 'excerpt', 'comments' ),
	);

	register_post_type( 'carousel_item', $args );
}

add_action( 'init', 'register_carousel_items_post_type' );

function get_carousel_suggested_items($request) {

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
			'carousel/v1',
			'/items',
			[
				'methods' => 'GET',
				'callback' => 'get_carousel_suggested_items',
				'permission_callback' => '__return_true', // Allow public access
			]
		);
	}
);


