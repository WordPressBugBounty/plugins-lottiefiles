<?php
/**
 * Plugin Name: LottieFiles
 * Plugin URI: https://lottiefiles.com/plugins/wordpress
 * Description: LottieFiles for WordPress is the easiest way to add Lottie animations to your WordPress website using the Gutenberg editor.
 * Author: LottieFiles
 * Author URI: https://lottiefiles.com/
 * Version: 3.1.1
 * Requires at least: 5.9
 * Requires PHP: 5.6
 * License: GPLv2 or later
 * Text Domain: lottiefiles
 *
 * @package LottieFiles
 */

defined( 'ABSPATH' ) || exit;

define( 'LOTTIEFILES_PLUGIN_FILE', __FILE__ );
define( 'LOTTIE_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
require_once LOTTIE_PLUGIN_DIR . 'src/common.php';
require_once LOTTIE_PLUGIN_DIR . 'src/gutenberg-block/init.php';
require_once LOTTIE_PLUGIN_DIR . 'src/admin/settings/init.php';

register_activation_hook( __FILE__, 'lottiefiles_activate' );
add_action( 'admin_init', 'lottiefiles_activation_redirect' );

/** Schedule the settings redirect on activation. */
function lottiefiles_activate() {
	add_option( 'lottiefiles_activation_redirect', true );
}

/** Open the settings page on the next admin request after activation. */
function lottiefiles_activation_redirect() {
	if ( get_option( 'lottiefiles_activation_redirect', false ) ) {
		delete_option( 'lottiefiles_activation_redirect' );
		wp_safe_redirect( admin_url( 'admin.php?page=lottiefiles-admin-settings' ) );
		exit;
	}
}

/**
 * Add animation formats to the site's allowed uploads.
 *
 * @param array $mimes Permitted extensions and MIME types.
 * @return array
 */
function lottiefiles_mime_types( $mimes ) {
	$mimes['json']   = 'application/json';
	$mimes['lottie'] = 'application/zip';
	return $mimes;
}
add_filter( 'upload_mimes', 'lottiefiles_mime_types' );

/**
 * Some hosts identify JSON as plain text. Check its contents before accepting it.
 * Keep core's checks for text files, archives and all other uploads.
 *
 * @param array  $data     WordPress file validation result.
 * @param string $file     Uploaded temporary file.
 * @param string $filename Original filename.
 * @param array  $mimes    Allowed site MIME types.
 * @param string $real_mime Detected MIME type.
 * @return array
 */
function lottiefiles_filetypes( $data, $file, $filename, $mimes, $real_mime ) {
	if ( ! empty( $data['type'] ) || 'text/plain' !== $real_mime ) {
		return $data;
	}
	$allowed = wp_check_filetype( $filename, $mimes );
	if ( 'json' !== $allowed['ext'] || 'application/json' !== $allowed['type'] || ! is_readable( $file ) ) {
		return $data;
	}

	$animation = json_decode( file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local uploaded temporary file.
	if ( is_array( $animation ) && isset( $animation['layers'] ) && is_array( $animation['layers'] ) ) {
		$data['ext']  = 'json';
		$data['type'] = 'application/json';
	}

	return $data;
}
add_filter( 'wp_check_filetype_and_ext', 'lottiefiles_filetypes', 10, 5 );
