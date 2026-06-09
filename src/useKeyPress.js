import { useEffect, useState } from "react";

function matchesKey(expectedKey, event) {
	if (typeof expectedKey === "function") {
		return expectedKey(event);
	}

	if (Array.isArray(expectedKey)) {
		return expectedKey.includes(event.key);
	}

	return event.key === expectedKey;
}

function useKeyPress(expectedKey, target) {
	const [isPressed, setIsPressed] = useState(false);

	useEffect(() => {
		const eventTarget = target ?? (typeof window !== "undefined" ? window : null);

		if (!eventTarget || typeof eventTarget.addEventListener !== "function") {
			return undefined;
		}

		function handleKeyDown(event) {
			if (matchesKey(expectedKey, event)) {
				setIsPressed(true);
			}
		}

		function handleKeyUp(event) {
			if (matchesKey(expectedKey, event)) {
				setIsPressed(false);
			}
		}

		eventTarget.addEventListener("keydown", handleKeyDown);
		eventTarget.addEventListener("keyup", handleKeyUp);

		return () => {
			eventTarget.removeEventListener("keydown", handleKeyDown);
			eventTarget.removeEventListener("keyup", handleKeyUp);
		};
	}, [expectedKey, target]);

	return isPressed;
}

export default useKeyPress;
