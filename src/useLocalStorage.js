import * as React from "react";

function canUseLocalStorage() {
	return typeof window !== "undefined" && Boolean(window.localStorage);
}

function parseStoredValue(value) {
	if (value === null) {
		return undefined;
	}

	try {
		return JSON.parse(value);
	} catch (_error) {
		return value;
	}
}

function stringifyValue(value) {
	return JSON.stringify(value);
}

function readValue(key, initialValue) {
	if (!canUseLocalStorage()) {
		return typeof initialValue === "function" ? initialValue() : initialValue;
	}

	const storedValue = parseStoredValue(window.localStorage.getItem(key));

	if (storedValue === undefined) {
		return typeof initialValue === "function" ? initialValue() : initialValue;
	}

	return storedValue;
}

function useLocalStorage(key, initialValue) {
	const [value, setValue] = React.useState(() => readValue(key, initialValue));

	React.useEffect(() => {
		setValue(readValue(key, initialValue));
	}, [initialValue, key]);

	const writeValue = React.useCallback(
		(nextValue) => {
			setValue((currentValue) => {
				const resolvedValue =
					typeof nextValue === "function" ? nextValue(currentValue) : nextValue;

				if (canUseLocalStorage()) {
					if (resolvedValue === undefined) {
						window.localStorage.removeItem(key);
					} else {
						window.localStorage.setItem(key, stringifyValue(resolvedValue));
					}
				}

				return resolvedValue;
			});
		},
		[key],
	);

	const removeValue = React.useCallback(() => {
		if (canUseLocalStorage()) {
			window.localStorage.removeItem(key);
		}

		setValue(undefined);
	}, [key]);

	React.useEffect(() => {
		if (typeof window === "undefined") {
			return undefined;
		}

		function handleStorage(event) {
			if (event.key === key) {
				setValue(parseStoredValue(event.newValue));
			}
		}

		window.addEventListener("storage", handleStorage);

		return () => {
			window.removeEventListener("storage", handleStorage);
		};
	}, [key]);

	return [value, writeValue, removeValue];
}

export default useLocalStorage;
