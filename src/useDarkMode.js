import { useCallback, useEffect, useState } from "react";
import useMedia from "./useMedia.js";

export const DarkModeStorageKey = "yahr:dark-mode";

function readStoredPreference() {
	if (typeof window === "undefined" || !window.localStorage) {
		return null;
	}

	const value = window.localStorage.getItem(DarkModeStorageKey);

	if (value === "true") {
		return true;
	}

	if (value === "false") {
		return false;
	}

	return null;
}

function useDarkMode(className = "dark") {
	const prefersDarkMode = useMedia("(prefers-color-scheme: dark)");
	const [enabled, setEnabled] = useState(() => {
		const storedPreference = readStoredPreference();
		return storedPreference ?? prefersDarkMode;
	});

	useEffect(() => {
		const storedPreference = readStoredPreference();

		if (storedPreference === null) {
			setEnabled(prefersDarkMode);
		}
	}, [prefersDarkMode]);

	useEffect(() => {
		if (typeof document === "undefined") {
			return undefined;
		}

		document.documentElement.classList.toggle(className, enabled);

		if (typeof window !== "undefined" && window.localStorage) {
			window.localStorage.setItem(DarkModeStorageKey, String(enabled));
		}

		return () => {
			document.documentElement.classList.remove(className);
		};
	}, [className, enabled]);

	const toggle = useCallback(() => {
		setEnabled((currentValue) => !currentValue);
	}, []);

	return [enabled, toggle, setEnabled];
}

export default useDarkMode;
