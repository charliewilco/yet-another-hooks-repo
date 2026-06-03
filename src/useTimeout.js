import * as React from "react";

function useTimeout(callback, delay) {
	const callbackRef = React.useRef(callback);
	const timeoutRef = React.useRef();

	React.useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	const clear = React.useCallback(() => {
		clearTimeout(timeoutRef.current);
		timeoutRef.current = undefined;
	}, []);

	const reset = React.useCallback(() => {
		clear();

		if (delay === null || delay === undefined) {
			return;
		}

		timeoutRef.current = setTimeout(() => {
			callbackRef.current();
		}, delay);
	}, [clear, delay]);

	React.useEffect(() => {
		reset();
		return clear;
	}, [clear, reset]);

	return { clear, reset };
}

export default useTimeout;
