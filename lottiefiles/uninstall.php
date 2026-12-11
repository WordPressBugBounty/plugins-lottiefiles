<?php
/**
 * Remove plugin options on uninstall.
 *
 * @package LottieFiles
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

/** Remove this site's plugin settings, including the saved administrator account. */
function lottiefiles_delete_site_options() {
	delete_option( 'lottiefiles_options' );
	delete_option( 'lottie_config_admin' );
	delete_option( 'lottiefiles_activation_redirect' );
}

/** Clear credentials stored by the plugin on every site and user account. */
function lottiefiles_uninstall_accounts() {
	global $wpdb;

	if ( is_multisite() ) {
		$offset = 0;
		do {
			$sites = get_sites(
				array(
					'fields' => 'ids',
					'number' => 100,
					'offset' => $offset,
				)
			);
			foreach ( $sites as $site_id ) {
				switch_to_blog( $site_id );
				lottiefiles_delete_site_options();
				restore_current_blog();
			}
			$site_count = count( $sites );
			$offset    += $site_count;
		} while ( 100 === $site_count );
	} else {
		lottiefiles_delete_site_options();
	}

	// The legacy key contains the owner ID. WordPress has no bulk lookup for these exact keys.
	$prefix  = 'lottie_config_-';
	$last_id = 0;
	do {
		$records = $wpdb->get_results( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- One-time, indexed uninstall lookup. Use the metadata API for deletion and cache invalidation.
			$wpdb->prepare(
				"SELECT umeta_id FROM $wpdb->usermeta WHERE umeta_id > %d AND meta_key LIKE %s AND meta_key = CONCAT(%s, user_id) ORDER BY umeta_id LIMIT 100",
				$last_id,
				$wpdb->esc_like( $prefix ) . '%',
				$prefix
			)
		);
		foreach ( $records as $record ) {
			$last_id = (int) $record->umeta_id;
			delete_metadata_by_mid( 'user', $last_id );
		}
		$record_count = count( $records );
	} while ( 100 === $record_count );
}
lottiefiles_uninstall_accounts();
