import * as React from "react";

function getMatches(query, defaultValue) {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
		return defaultValue;
	}

	return window.matchMedia(query).matches;
}

function useMedia(query, defaultValue = false) {
	const [matches, setMatches] = React.useState(() =>
		getMatches(query, defaultValue),
	);

	React.useEffect(() => {
		if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
			return undefined;
		}

		const mediaQueryList = window.matchMedia(query);

		function handleChange(event) {
			setMatches(event.matches);
		}

		setMatches(mediaQueryList.matches);

		if (typeof mediaQueryList.addEventListener === "function") {
			mediaQueryList.addEventListener("change", handleChange);
			return () => mediaQueryList.removeEventListener("change", handleChange);
		}

		mediaQueryList.addListener(handleChange);
		return () => mediaQueryList.removeListener(handleChange);
	}, [query]);

	return matches;
}

export default useMedia;
