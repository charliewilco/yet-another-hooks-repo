import * as React from "react";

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
	const [value, setValue] = React.useState(Boolean(initialValue));

	const toggle = React.useCallback((nextValue) => {
		setValue((currentValue) => resolveNextValue(nextValue, currentValue));
	}, []);

	return [value, toggle, setValue];
}

export default useToggle;
