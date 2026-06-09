import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useClipboard from "./useClipboard.js";

describe("useClipboard", () => {
	beforeEach(() => {
		Object.defineProperty(navigator, "clipboard", {
			configurable: true,
			value: {
				writeText: mock.fn(() => Promise.resolve()),
			},
		});
	});

	test("copies text and stores copy state", async () => {
		const { result } = renderHook(() => useClipboard("hello"));

		await act(async () => {
			await result.current[0]();
		});

		assert.equal(navigator.clipboard.writeText.mock.callCount(), 1);
		assert.equal(navigator.clipboard.writeText.mock.calls[0].arguments[0], "hello");
		assert.deepEqual(result.current[1], {
			copied: true,
			error: null,
			value: "hello",
		});
	});

	test("throws and stores failure state when the Clipboard API is unavailable", async () => {
		Object.defineProperty(navigator, "clipboard", {
			configurable: true,
			value: undefined,
		});
		const { result } = renderHook(() => useClipboard("hello"));
		let error;

		await act(async () => {
			try {
				await result.current[0]();
			} catch (nextError) {
				error = nextError;
			}
		});

		assert.match(error.message, /Clipboard API is not available/);
		assert.equal(result.current[1].copied, false);
		assert.equal(result.current[1].error, error);
		assert.equal(result.current[1].value, "hello");
	});

	test("stores write failures and preserves the attempted value", async () => {
		const writeError = new Error("denied");
		navigator.clipboard.writeText = mock.fn(() => Promise.reject(writeError));
		const { result } = renderHook(() => useClipboard());
		let error;

		await act(async () => {
			try {
				await result.current[0]("fallback");
			} catch (nextError) {
				error = nextError;
			}
		});

		assert.equal(error, writeError);
		assert.deepEqual(result.current[1], {
			copied: false,
			error: writeError,
			value: "fallback",
		});
	});
});
