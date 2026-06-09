import type { RefCallback } from "react";

export interface MeasureRect {
	bottom: number;
	height: number;
	left: number;
	right: number;
	top: number;
	width: number;
	x: number;
	y: number;
}

/**
 * Returns a callback ref and the latest bounding client rect for its element.
 */
export default function useMeasure<T extends Element>(): [
	ref: RefCallback<T>,
	rect: MeasureRect,
];
