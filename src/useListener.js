import { useEffect, useRef } from "react";

function resolveTarget(target) {
	if (target && "current" in target) {
		return target.current;
	}

	return target;
}

function useListener(target, eventName, listener, options) {
	const listenerRef = useRef(listener);

	useEffect(() => {
		listenerRef.current = listener;
	}, [listener]);

	useEffect(() => {
		const eventTarget = resolveTarget(target);

		if (!eventTarget || typeof eventTarget.addEventListener !== "function") {
			return undefined;
		}

		function handleEvent(event) {
			listenerRef.current(event);
		}

		eventTarget.addEventListener(eventName, handleEvent, options);

		return () => {
			eventTarget.removeEventListener(eventName, handleEvent, options);
		};
	}, [eventName, options, target]);
}

export default useListener;
