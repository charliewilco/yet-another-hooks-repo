import { useEffect, useState } from "react";

function readOfflineState() {
	if (typeof navigator === "undefined") {
		return false;
	}

	return !navigator.onLine;
}

function useOffline() {
	const [isOffline, setIsOffline] = useState(readOfflineState);

	useEffect(() => {
		if (typeof window === "undefined") {
			return undefined;
		}

		function handleChange() {
			setIsOffline(readOfflineState());
		}

		window.addEventListener("offline", handleChange);
		window.addEventListener("online", handleChange);

		return () => {
			window.removeEventListener("offline", handleChange);
			window.removeEventListener("online", handleChange);
		};
	}, []);

	return isOffline;
}

export default useOffline;
