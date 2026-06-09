import { useEffect, useState } from "react";

function readViewportSize() {
	if (typeof window === "undefined") {
		return { height: 0, width: 0 };
	}

	return {
		height: window.innerHeight,
		width: window.innerWidth,
	};
}

function useViewPortSize() {
	const [size, setSize] = useState(readViewportSize);

	useEffect(() => {
		if (typeof window === "undefined") {
			return undefined;
		}

		function handleResize() {
			setSize(readViewportSize());
		}

		window.addEventListener("resize", handleResize);
		handleResize();

		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	return size;
}

export { useViewPortSize as useViewportSize };
export default useViewPortSize;
