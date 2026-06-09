import { useCallback, useState } from "react";

function useClipboard(value = "") {
	const [state, setState] = useState({
		copied: false,
		error: null,
		value,
	});

	const copy = useCallback(
		async (nextValue) => {
			const text = String(nextValue ?? value);

			if (
				typeof navigator === "undefined" ||
				!navigator.clipboard ||
				typeof navigator.clipboard.writeText !== "function"
			) {
				const error = new Error("Clipboard API is not available.");
				setState({ copied: false, error, value: text });
				throw error;
			}

			try {
				await navigator.clipboard.writeText(text);
				setState({ copied: true, error: null, value: text });
				return text;
			} catch (error) {
				setState({ copied: false, error, value: text });
				throw error;
			}
		},
		[value],
	);

	return [copy, state];
}

export default useClipboard;
