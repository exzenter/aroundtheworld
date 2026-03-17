/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * The save function — outputs static markup.
 * Dynamic rendering via render.php handles the actual front-end output.
 * Return null to use server-side rendering exclusively.
 */
export default function save() {
  return null;
}
