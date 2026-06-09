import { useEffect, useState } from "react";

function resolveTarget(target) {
	if (target && "current" in target) {
		return target.current;
	}

	return target ?? (typeof window !== "undefined" ? window : null);
}

function readScrollPosition(target) {
	if (!target) {
		return { x: 0, y: 0 };
	}

	if (target === window) {
		return {
			x: window.scrollX ?? window.pageXOffset ?? 0,
			y: window.scrollY ?? window.pageYOffset ?? 0,
		};
	}

	return {
		x: target.scrollLeft ?? 0,
		y: target.scrollTop ?? 0,
	};
}

function getDirection(previous, next) {
	if (next.y > previous.y) {
		return "down";
	}

	if (next.y < previous.y) {
		return "up";
	}

	if (next.x > previous.x) {
		return "right";
	}

	if (next.x < previous.x) {
		return "left";
	}

	return null;
}

function useScroll(target) {
	const [state, setState] = useState({
		direction: null,
		x: 0,
		y: 0,
	});

	useEffect(() => {
		const eventTarget = resolveTarget(target);

		if (!eventTarget || typeof eventTarget.addEventListener !== "function") {
			return undefined;
		}

		function handleScroll() {
			setState((previousState) => {
				const nextPosition = readScrollPosition(eventTarget);
				return {
					...nextPosition,
					direction: getDirection(previousState, nextPosition),
				};
			});
		}

		handleScroll();
		eventTarget.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			eventTarget.removeEventListener("scroll", handleScroll);
		};
	}, [target]);

	return state;
}

export default useScroll;
