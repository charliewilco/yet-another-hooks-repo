export interface TimeoutControls {
	clear(): void;
	reset(): void;
}

/**
 * Runs the latest callback after a delay and exposes clear/reset controls.
 */
export default function useTimeout(
	callback: () => void,
	delay?: number | null,
): TimeoutControls;
