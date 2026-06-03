import type * as React from "react";

/**
 * Syncs a React value with localStorage using JSON serialization.
 */
export default function useLocalStorage<Value>(
	key: string,
	initialValue?: Value | (() => Value),
): [
	value: Value | undefined,
	setValue: React.Dispatch<React.SetStateAction<Value | undefined>>,
	removeValue: () => void,
];
