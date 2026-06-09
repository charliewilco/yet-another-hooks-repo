import { useCallback, useLayoutEffect, useState } from "react";

const emptyRect = {
	bottom: 0,
	height: 0,
	left: 0,
	right: 0,
	top: 0,
	width: 0,
	x: 0,
	y: 0,
};

function toRect(rect) {
	return {
		bottom: rect.bottom,
		height: rect.height,
		left: rect.left,
		right: rect.right,
		top: rect.top,
		width: rect.width,
		x: rect.x,
		y: rect.y,
	};
}

function useMeasure() {
	const [node, setNode] = useState(null);
	const [rect, setRect] = useState(emptyRect);

	const ref = useCallback((element) => {
		setNode(element);
	}, []);

	useLayoutEffect(() => {
		if (!node || typeof node.getBoundingClientRect !== "function") {
			return undefined;
		}

		function measure() {
			setRect(toRect(node.getBoundingClientRect()));
		}

		measure();

		if (typeof ResizeObserver === "undefined") {
			return undefined;
		}

		const observer = new ResizeObserver(measure);
		observer.observe(node);

		return () => observer.disconnect();
	}, [node]);

	return [ref, rect];
}

export default useMeasure;
