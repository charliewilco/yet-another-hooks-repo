import type { Dispatch, SetStateAction } from "react";

export type ToggleValue = boolean | ((currentValue: boolean) => boolean);

/**
 * Returns a boolean, a toggle/set helper, and the raw React state setter.
 */
export default function useToggle(
	initialValue?: boolean,
): [
	value: boolean,
	toggle: (value?: ToggleValue) => void,
	setValue: Dispatch<SetStateAction<boolean>>,
];
