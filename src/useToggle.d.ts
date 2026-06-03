import type * as React from "react";

export type ToggleValue = boolean | ((currentValue: boolean) => boolean);

/**
 * Returns a boolean, a toggle/set helper, and the raw React state setter.
 */
export default function useToggle(
	initialValue?: boolean,
): [
	value: boolean,
	toggle: (value?: ToggleValue) => void,
	setValue: React.Dispatch<React.SetStateAction<boolean>>,
];
