export interface ViewportSize {
	height: number;
	width: number;
}

/**
 * Tracks the viewport width and height. The camel-cased alias is useViewportSize.
 */
export default function useViewPortSize(): ViewportSize;

export function useViewportSize(): ViewportSize;
