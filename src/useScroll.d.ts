import type { RefObject } from "react";

export type ScrollDirection = "up" | "down" | "left" | "right" | null;

export interface ScrollState {
	direction: ScrollDirection;
	x: number;
	y: number;
}

export type ScrollTarget =
	| Window
	| HTMLElement
	| null
	| undefined
	| RefObject<HTMLElement | null>;

/**
 * Tracks scroll coordinates and the latest direction for a window or element.
 */
export default function useScroll(target?: ScrollTarget): ScrollState;
