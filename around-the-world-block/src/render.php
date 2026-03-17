<?php
/**
 * Server-side render for the Around the World block.
 *
 * @var array    $attributes Block attributes.
 * @var WP_Block $block      Block instance.
 */

$text          = $attributes['text']        ?? 'Around the World';
$radius        = (int)   ( $attributes['radius']       ?? 25 );
$spin_duration = (int)   ( $attributes['spinDuration'] ?? 25 );
$speed_y       = (float) ( $attributes['speedYMod']    ?? -3 );
$speed_x       = (float) ( $attributes['speedXMod']    ?? 1 );
$speed_z       = (float) ( $attributes['speedZMod']    ?? 0 );
$perspective   = (int)   ( $attributes['perspective']  ?? 1000 );
$blur_val      = (int)   ( $attributes['blur']         ?? 8 );
$min_height    = (int)   ( $attributes['minHeight']    ?? 100 );
$font_family   = $attributes['fontFamily'] ?? 'Iosevka';
$font_weight   = (int)   ( $attributes['fontWeight']   ?? 200 );

// Colors — colorWhite may contain rgba() from the alpha picker.
$color_black = $attributes['colorBlack'] ?? '#202126';
$color_white = $attributes['colorWhite'] ?? '#ffffff';

// Sanitize: allow hex and rgba/hsla values.
$color_black = wp_kses_no_null( $color_black );
$color_white = wp_kses_no_null( $color_white );

// Derive an opaque version of colorWhite for the disc/pixelate effect.
// The canvas background uses the original (possibly transparent) value.
$color_white_opaque = $color_white;
if ( preg_match( '/^#[0-9a-fA-F]{8}$/', $color_white ) ) {
	// 8-digit hex (#rrggbbaa) → strip alpha
	$color_white_opaque = substr( $color_white, 0, 7 );
} elseif ( preg_match( '/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/', $color_white, $m ) ) {
	// rgba(r,g,b,a) → rgb hex
	$color_white_opaque = sprintf( '#%02x%02x%02x', (int) $m[1], (int) $m[2], (int) $m[3] );
}

// Canvas sizing.
$canvas_width  = $attributes['canvasWidth']       ?? '100%';
$canvas_height = $attributes['canvasHeight']      ?? 'auto';
$canvas_ar     = $attributes['canvasAspectRatio'] ?? 'auto';

$styles = [
	"--radius: {$radius}vmin",
	"--radius-text: calc({$radius}vmin + 7vmin)",
	"--blur: {$blur_val}px",
	"--spinDuration: {$spin_duration}s",
	"--speedYMod: {$speed_y}",
	"--speedXMod: {$speed_x}",
	"--speedZMod: {$speed_z}",
	"--perspective: {$perspective}px",
	"--c-black: {$color_black}",
	"--c-white: {$color_white}",
	"--c-white-opaque: {$color_white_opaque}",
	"--c-bg: {$color_white}",
	"--c-onBg: {$color_black}",
	"--c-line: {$color_black}",
	"--atw-font-family: \"{$font_family}\", ui-monospace, \"Cascadia Code\", \"Source Code Pro\", Menlo, Consolas, monospace",
	"--atw-font-weight: {$font_weight}",
	"perspective: {$perspective}px",
	"min-height: {$min_height}vh",
	"width: {$canvas_width}",
	"overflow: hidden",
];

if ( 'auto' !== $canvas_height ) {
	$styles[] = "height: {$canvas_height}";
}
if ( 'auto' !== $canvas_ar ) {
	$styles[] = "aspect-ratio: {$canvas_ar}";
}

$letters = mb_str_split( $text );
$total   = count( $letters ) + 1;

$wrapper_attributes = get_block_wrapper_attributes( [
	'class' => 'around-the-world-block',
	'style' => implode( '; ', $styles ),
] );
?>
<div <?php echo $wrapper_attributes; ?>>
	<div class="atw-scene">
		<div class="atw-disc" aria-hidden="true"></div>
		<h1 class="atw-heading" aria-label="<?php echo esc_attr( $text ); ?>">
			<?php foreach ( $letters as $i => $char ) : ?>
				<span style="--i: <?php echo esc_attr( $i / $total ); ?>;" aria-hidden="true"><?php
					echo esc_html( ' ' === $char ? "\u{00A0}" : $char );
				?></span>
			<?php endforeach; ?>
		</h1>
	</div>
</div>
