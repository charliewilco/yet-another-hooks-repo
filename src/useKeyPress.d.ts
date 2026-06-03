export type KeyMatcher = string | string[] | ((event: KeyboardEvent) => boolean);

/**
 * Tracks whether a key, list of keys, or predicate-matched key is currently pressed.
 */
export default function useKeyPress(
	key: KeyMatcher,
	target?: Window | Document | HTMLElement,
): boolean;
