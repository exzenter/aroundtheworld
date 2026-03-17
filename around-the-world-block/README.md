# Around the World Block

A WordPress Gutenberg block that renders 3D spinning text with a punch-hole depth effect. Characters orbit in 3D space using CSS transforms, with customizable radius, speed, blur, perspective, and colors.

## Features

- 3D rotating text animation using CSS `transform-style: preserve-3d`
- Per-axis speed modifiers (X, Y, Z)
- Adjustable perspective, blur depth, and radius
- Custom font family and weight controls
- Front/back color theming
- Responsive canvas sizing with aspect ratio support
- Live preview in the block editor

## Requirements

- WordPress 6.6+
- PHP 8.1+

## Development

```bash
cd around-the-world-block
npm install
npm run start   # watch mode
npm run build   # production build
```

## Standalone Demo

The `src/` folder at the repo root contains the original CodePen prototype (HTML/JS/PostCSS).

## License

GPL-2.0-or-later
