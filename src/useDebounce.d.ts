export interface DebounceOptions {
	leading?: boolean;
	trailing?: boolean;
}

export interface DebouncedFunction<Arguments extends unknown[], ReturnValue> {
	(...args: Arguments): ReturnValue | undefined;
	cancel(): void;
	flush(): ReturnValue | undefined;
}

/**
 * Creates a debounced function with cancel and flush helpers.
 */
export function debounce<Arguments extends unknown[], ReturnValue>(
	callback: (...args: Arguments) => ReturnValue,
	wait?: number,
	options?: DebounceOptions,
): DebouncedFunction<Arguments, ReturnValue>;

/**
 * Keeps a debounced callback stable across renders while calling the latest callback.
 */
export function useDebouncedCallback<Arguments extends unknown[], ReturnValue>(
	callback: (...args: Arguments) => ReturnValue,
	wait?: number,
	options?: DebounceOptions,
): DebouncedFunction<Arguments, ReturnValue>;

/**
 * Returns a value after it has stopped changing for the requested delay.
 */
export default function useDebounce<Value>(value: Value, wait?: number): Value;
