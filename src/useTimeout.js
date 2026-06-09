import { useCallback, useEffect, useRef } from "react";

function useTimeout(callback, delay) {
	const callbackRef = useRef(callback);
	const timeoutRef = useRef();

	useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	const clear = useCallback(() => {
		clearTimeout(timeoutRef.current);
		timeoutRef.current = undefined;
	}, []);

	const reset = useCallback(() => {
		clear();

		if (delay === null || delay === undefined) {
			return;
		}

		timeoutRef.current = setTimeout(() => {
			callbackRef.current();
		}, delay);
	}, [clear, delay]);

	useEffect(() => {
		reset();
		return clear;
	}, [clear, reset]);

	return { clear, reset };
}

export default useTimeout;
