import { useCallback, useEffect, useState } from "react";

function normalizeSeconds(value) {
	return Math.max(0, Math.ceil(Number(value) || 0));
}

function useCountdown(initialSeconds, options = {}) {
	const step = normalizeSeconds(options.step ?? 1) || 1;
	const interval = Math.max(1, Number(options.interval ?? 1000));
	const initialValue = normalizeSeconds(initialSeconds);
	const [seconds, setSeconds] = useState(initialValue);
	const [isRunning, setIsRunning] = useState(Boolean(options.autoStart));

	const reset = useCallback(
		(nextSeconds) => {
			setSeconds(normalizeSeconds(nextSeconds ?? initialValue));
			setIsRunning(Boolean(options.autoStart));
		},
		[initialValue, options.autoStart],
	);

	const start = useCallback(() => setIsRunning(true), []);
	const pause = useCallback(() => setIsRunning(false), []);

	useEffect(() => {
		if (!isRunning || seconds <= 0) {
			return undefined;
		}

		const timerId = setInterval(() => {
			setSeconds((currentSeconds) => {
				const nextSeconds = Math.max(0, currentSeconds - step);

				if (nextSeconds === 0) {
					setIsRunning(false);
					if (typeof options.onComplete === "function") {
						options.onComplete();
					}
				}

				return nextSeconds;
			});
		}, interval);

		return () => clearInterval(timerId);
	}, [interval, isRunning, options, seconds, step]);

	return {
		isRunning,
		pause,
		reset,
		seconds,
		start,
	};
}

export default useCountdown;
