import type { Dispatch, SetStateAction } from "react";

export const DarkModeStorageKey: "yahr:dark-mode";

export type UseDarkModeResult = [
	enabled: boolean,
	toggle: () => void,
	setEnabled: Dispatch<SetStateAction<boolean>>,
];

/**
 * Syncs a dark-mode boolean with localStorage, matchMedia, and a root CSS class.
 */
export default function useDarkMode(className?: string): UseDarkModeResult;
