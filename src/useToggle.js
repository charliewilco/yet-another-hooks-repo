import { useCallback, useState } from "react";

function resolveNextValue(nextValue, currentValue) {
	if (typeof nextValue === "boolean") {
		return nextValue;
	}

	if (typeof nextValue === "function") {
		return Boolean(nextValue(currentValue));
	}

	return !currentValue;
}

function useToggle(initialValue = false) {
	const [value, setValue] = useState(Boolean(initialValue));

	const toggle = useCallback((nextValue) => {
		setValue((currentValue) => resolveNextValue(nextValue, currentValue));
	}, []);

	return [value, toggle, setValue];
}

export default useToggle;
