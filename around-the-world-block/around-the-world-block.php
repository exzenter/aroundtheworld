<?php
/**
 * Plugin Name:       Around the World Block
 * Description:       A 3D spinning text animation block with full customization controls.
 * Requires at least: 6.6
 * Requires PHP:      8.1
 * Version:           1.0.0
 * Author:            Your Name
 * License:           GPL-2.0-or-later
 * Text Domain:       around-the-world-block
 *
 * @package AroundTheWorldBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function around_the_world_block_init(): void {
	register_block_type( __DIR__ . '/build' );
}
add_action( 'init', 'around_the_world_block_init' );
