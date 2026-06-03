export interface CountdownOptions {
	autoStart?: boolean;
	interval?: number;
	onComplete?: () => void;
	step?: number;
}

export interface CountdownControls {
	isRunning: boolean;
	pause(): void;
	reset(seconds?: number): void;
	seconds: number;
	start(): void;
}

/**
 * Counts down from an initial number of seconds and exposes explicit controls.
 */
export default function useCountdown(
	initialSeconds: number,
	options?: CountdownOptions,
): CountdownControls;
