import assert from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";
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

	it("copies text and stores copy state", async () => {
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
});
