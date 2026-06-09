import { useEffect, useState } from "react";

const DEFAULT_EVENTS = [
	"keydown",
	"mousedown",
	"mousemove",
	"scroll",
	"touchstart",
	"wheel",
];

function useIdle(timeout = 60000, events = DEFAULT_EVENTS) {
	const [isIdle, setIsIdle] = useState(false);

	useEffect(() => {
		if (typeof window === "undefined") {
			return undefined;
		}

		let timeoutId;

		function markActive() {
			setIsIdle(false);
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => setIsIdle(true), timeout);
		}

		events.forEach((eventName) => {
			window.addEventListener(eventName, markActive, { passive: true });
		});
		markActive();

		return () => {
			clearTimeout(timeoutId);
			events.forEach((eventName) => {
				window.removeEventListener(eventName, markActive);
			});
		};
	}, [events, timeout]);

	return isIdle;
}

export default useIdle;
