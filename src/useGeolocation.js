import { useEffect, useState } from "react";

function useGeolocation(options = {}) {
	const { enableHighAccuracy, maximumAge, timeout } = options;
	const [state, setState] = useState({
		error: null,
		loading: true,
		position: null,
	});

	useEffect(() => {
		if (
			typeof navigator === "undefined" ||
			!navigator.geolocation ||
			typeof navigator.geolocation.getCurrentPosition !== "function"
		) {
			setState({
				error: new Error("Geolocation API is not available."),
				loading: false,
				position: null,
			});
			return undefined;
		}

		let watchId = null;
		let cancelled = false;
		const positionOptions = {
			enableHighAccuracy,
			maximumAge,
			timeout,
		};

		function handleSuccess(position) {
			if (!cancelled) {
				setState({ error: null, loading: false, position });
			}
		}

		function handleError(error) {
			if (!cancelled) {
				setState({ error, loading: false, position: null });
			}
		}

		navigator.geolocation.getCurrentPosition(
			handleSuccess,
			handleError,
			positionOptions,
		);

		if (typeof navigator.geolocation.watchPosition === "function") {
			watchId = navigator.geolocation.watchPosition(
				handleSuccess,
				handleError,
				positionOptions,
			);
		}

		return () => {
			cancelled = true;

			if (
				watchId !== null &&
				typeof navigator.geolocation.clearWatch === "function"
			) {
				navigator.geolocation.clearWatch(watchId);
			}
		};
	}, [enableHighAccuracy, maximumAge, timeout]);

	return state;
}

export default useGeolocation;
