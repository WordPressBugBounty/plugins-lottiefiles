<?php
/**
 * Register the LottieFiles editor and the per-block playback surface.
 *
 * @package LottieFiles
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register scripts without loading a player on every page.
 */
function lottiefiles_register_block() {
	$base   = plugins_url( 'build/', LOTTIEFILES_PLUGIN_FILE );
	$editor = require LOTTIE_PLUGIN_DIR . 'build/index.asset.php';
	$front  = require LOTTIE_PLUGIN_DIR . 'build/frontend-helper.asset.php';

	wp_register_script( 'lottiefiles-block-js', $base . 'index.js', $editor['dependencies'], $editor['version'], true );
	wp_register_style( 'lottiefiles-player-controls', plugins_url( 'src/player/controls.css', LOTTIEFILES_PLUGIN_FILE ), array(), (string) filemtime( LOTTIE_PLUGIN_DIR . 'src/player/controls.css' ) );
	wp_register_style( 'lottiefiles-style-css', $base . 'index.css', array( 'wp-components', 'lottiefiles-player-controls' ), $editor['version'] );
	wp_register_script( 'lottiefiles-block-frontend', $base . 'frontend-helper.js', $front['dependencies'], $front['version'], true );

	register_block_type(
		'gb/lottiefiles',
		array(
			'editor_script'   => 'lottiefiles-block-js',
			'editor_style'    => 'lottiefiles-style-css',
			'render_callback' => 'lottiefiles_render_block',
			'supports'        => array( 'align' => array( 'wide', 'full' ) ),
		)
	);
}
add_action( 'init', 'lottiefiles_register_block' );

/**
 * Emit only a mount generated for this block, including previously saved posts.
 *
 * @param array $attributes Parsed attributes from the block comment.
 * @return string Escaped block markup.
 */
function lottiefiles_render_block( $attributes ) {
	$keys   = array( 'src', 'jsonSrc', 'width', 'height', 'speed', 'mode', 'direction', 'background', 'contentAlign', 'interactivitymode', 'interactivitytype', 'loopHack', 'autoplay', 'controls', 'loop', 'forceflag', 'framesstart', 'framesend', 'visibilitystart', 'visibilityend' );
	$config = array_intersect_key( $attributes, array_flip( $keys ) );
	$id     = 'lottiefiles-' . wp_generate_uuid4();

	wp_enqueue_style( 'lottiefiles-player-controls' );
	wp_enqueue_script( 'lottiefiles-block-frontend' );
	wp_add_inline_script(
		'lottiefiles-block-frontend',
		'if (!Array.isArray(window.lottieFilesMounts)) { window.lottieFilesMounts = []; } window.lottieFilesMounts.push(' . wp_json_encode( $id ) . ');',
		'before'
	);

	return sprintf(
		'<div %1$s><div id="%2$s" data-lottiefiles="%3$s"></div></div>',
		get_block_wrapper_attributes(),
		esc_attr( $id ),
		esc_attr( wp_json_encode( $config ) )
	);
}

/** Pass the current user's usage-sharing choice to the editor. */
function lottiefiles_editor_consent() {
	$settings = lottiefiles_current_settings();
	$consent  = isset( $settings['shareUserData'] ) && true === $settings['shareUserData'];
	wp_add_inline_script( 'lottiefiles-block-js', 'window.lottieFilesUsageConsent = ' . wp_json_encode( $consent ) . ';', 'before' );
}
add_action( 'enqueue_block_editor_assets', 'lottiefiles_editor_consent' );
