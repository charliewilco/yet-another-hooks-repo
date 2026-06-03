import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useKeyPress from "./useKeyPress.js";

describe("useKeyPress", () => {
	it("tracks whether a key is pressed", () => {
		const { result } = renderHook(() => useKeyPress("k"));

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keydown", { key: "k" }));
		});

		assert.equal(result.current, true);

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keyup", { key: "k" }));
		});

		assert.equal(result.current, false);
	});
});
