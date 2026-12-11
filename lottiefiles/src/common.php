<?php
/**
 * Per-user account settings for the block editor.
 *
 * @package LottieFiles
 */

defined( 'ABSPATH' ) || exit;

/** Access to account settings requires access to the editor. */
function lottiefiles_manage_own_settings() {
	return current_user_can( 'edit_posts' ) || current_user_can( 'manage_options' );
}

/** Keep existing option and user-meta keys compatible with previous versions. */
function lottiefiles_user_settings_key() {
	return 'lottie_config_-' . get_current_user_id();
}

/** Read the current user's stored settings. */
function lottiefiles_current_settings() {
	$value = current_user_can( 'manage_options' ) ? get_option( 'lottie_config_admin' ) : get_user_meta( get_current_user_id(), lottiefiles_user_settings_key(), true );
	$data  = is_string( $value ) ? json_decode( $value, true ) : null;
	if ( ! is_array( $data ) ) {
		$data = array( 'is_block_logged_in' => false );
	} else {
		$data['is_block_logged_in'] = ! empty( $data['userData']['accessToken'] ) && is_string( $data['userData']['accessToken'] );
		// 3.1.0 preselected sharing during setup. Only honor choices saved with the opt-in UI.
		$data['shareUserData'] = isset( $data['usageSharingOptIn'] ) && true === $data['usageSharingOptIn'];
		unset( $data['usageSharingOptIn'] );
	}
	return $data;
}

/** Return only the current user's settings. */
function lottiefiles_read_settings() {
	$response = rest_ensure_response( lottiefiles_current_settings() );
	$response->header( 'Cache-Control', 'private, no-store' );
	return $response;
}

/**
 * Store account data in the authenticated user's existing settings record.
 *
 * @param WP_REST_Request $request Settings submitted as JSON or form fields.
 */
function lottiefiles_write_settings( $request ) {
	$is_json = $request->is_json_content_type();
	$params  = $is_json ? $request->get_json_params() : $request->get_body_params();
	if ( ! is_array( $params ) || empty( $params ) ) {
		return new WP_Error( 'lottiefiles_settings', __( 'Invalid settings.', 'lottiefiles' ), array( 'status' => 400 ) );
	}
	// An editor sign-in updates only credentials. Keep preferences from the current user's record.
	$saved       = array( 'userData' ) === array_keys( $params ) ? lottiefiles_current_settings() : array();
	$enabled     = $is_json ? array( true ) : array( '1', 'true' );
	$admin       = current_user_can( 'manage_options' );
	$data        = array( 'isAdmin' => $admin );
	$preferences = array(
		'usageSharingOptIn' => 'shareUserData',
		'copyLottieToMedia' => 'copyLottieToMedia',
		'switchAccount'     => 'switchAccount',
	);
	foreach ( $preferences as $key => $saved_key ) {
		$data[ $key ] = isset( $params[ $key ] ) ? in_array( $params[ $key ], $enabled, true ) : ( isset( $saved[ $saved_key ] ) && rest_sanitize_boolean( $saved[ $saved_key ] ) );
	}
	if ( ! $admin ) {
		$data['switchAccount'] = false;
	}
	if ( isset( $params['userData'] ) ) {
		if ( ! is_array( $params['userData'] ) ) {
			return new WP_Error( 'lottiefiles_settings', __( 'Invalid account details.', 'lottiefiles' ), array( 'status' => 400 ) );
		}
		$user = $params['userData'];
		// Reject malformed account fields before sanitizers or storage receive them.
		foreach ( array( 'accessToken', 'name', 'username', 'avatarUrl', 'email' ) as $field ) {
			if ( isset( $user[ $field ] ) && ! is_string( $user[ $field ] ) ) {
					return new WP_Error( 'lottiefiles_settings', __( 'Invalid account details.', 'lottiefiles' ), array( 'status' => 400 ) );
			}
		}
		if ( isset( $user['id'] ) && ! is_int( $user['id'] ) && ! is_string( $user['id'] ) ) {
			return new WP_Error( 'lottiefiles_settings', __( 'Invalid account details.', 'lottiefiles' ), array( 'status' => 400 ) );
		}
		$data['userData'] = array();
		foreach ( array( 'accessToken', 'name', 'username' ) as $key ) {
			if ( isset( $user[ $key ] ) ) {
				$data['userData'][ $key ] = sanitize_text_field( $user[ $key ] );
			}
		}
		$data['userData']['id']        = isset( $user['id'] ) ? absint( $user['id'] ) : 0;
		$data['userData']['avatarUrl'] = isset( $user['avatarUrl'] ) ? esc_url_raw( $user['avatarUrl'], array( 'http', 'https' ) ) : '';
		$data['userData']['email']     = isset( $user['email'] ) ? sanitize_email( $user['email'] ) : '';
	}
	$value = wp_json_encode( $data );
	if ( $admin ) {
		update_option( 'lottie_config_admin', $value, false );
	} else {
		update_user_meta( get_current_user_id(), lottiefiles_user_settings_key(), wp_slash( $value ) );
	}
	return lottiefiles_read_settings();
}

/** Remove the account belonging to the authenticated user. */
function lottiefiles_delete_settings() {
	if ( current_user_can( 'manage_options' ) ) {
		delete_option( 'lottie_config_admin' );
	} else {
		delete_user_meta( get_current_user_id(), lottiefiles_user_settings_key() );
	}
	return rest_ensure_response( true );
}

/** Register the settings endpoint with WordPress REST authentication. */
function lottiefiles_register_settings_route() {
	$routes  = array();
	$methods = array(
		'GET'    => 'lottiefiles_read_settings',
		'POST'   => 'lottiefiles_write_settings',
		'DELETE' => 'lottiefiles_delete_settings',
	);
	foreach ( $methods as $method => $callback ) {
		$routes[] = array(
			'methods'             => $method,
			'callback'            => $callback,
			'permission_callback' => 'lottiefiles_manage_own_settings',
		);
	}
	register_rest_route( 'lottiefiles/v1', '/settings/', $routes );
}
add_action( 'rest_api_init', 'lottiefiles_register_settings_route' );
