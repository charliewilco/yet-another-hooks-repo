import { useEffect, useMemo, useRef, useState } from "react";

export function debounce(callback, wait = 0, options = {}) {
	let timeoutId;
	let latestArgs;
	let latestThis;

	function invoke() {
		const result = callback.apply(latestThis, latestArgs);
		latestArgs = undefined;
		latestThis = undefined;
		return result;
	}

	function debounced(...args) {
		latestArgs = args;
		latestThis = this;

		const shouldCallNow = options.leading && timeoutId === undefined;

		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => {
			timeoutId = undefined;

			if (options.trailing !== false && !shouldCallNow) {
				invoke();
			}
		}, wait);

		if (shouldCallNow) {
			return invoke();
		}

		return undefined;
	}

	debounced.cancel = () => {
		clearTimeout(timeoutId);
		timeoutId = undefined;
		latestArgs = undefined;
		latestThis = undefined;
	};

	debounced.flush = () => {
		if (timeoutId === undefined) {
			return undefined;
		}

		clearTimeout(timeoutId);
		timeoutId = undefined;
		return invoke();
	};

	return debounced;
}

export function useDebouncedCallback(callback, wait = 0, options = {}) {
	const callbackRef = useRef(callback);

	useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	return useMemo(
		() => debounce((...args) => callbackRef.current(...args), wait, options),
		[wait, options.leading, options.trailing],
	);
}

export default function useDebounce(value, wait = 0) {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			setDebouncedValue(value);
		}, wait);

		return () => clearTimeout(timeoutId);
	}, [value, wait]);

	return debouncedValue;
}
