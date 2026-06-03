export interface ClipboardState {
	copied: boolean;
	error: Error | null;
	value: string;
}

export type CopyToClipboard = (value?: string) => Promise<string>;

/**
 * Returns an async copy function and the last clipboard write state.
 */
export default function useClipboard(
	value?: string,
): [CopyToClipboard, ClipboardState];
