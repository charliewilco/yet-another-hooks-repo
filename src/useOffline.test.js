import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useOffline from "./useOffline.js";

function setOnline(value) {
	Object.defineProperty(navigator, "onLine", {
		configurable: true,
		value,
	});
}

describe("useOffline", () => {
	it("tracks offline and online events", () => {
		setOnline(true);
		const { result } = renderHook(() => useOffline());

		assert.equal(result.current, false);

		act(() => {
			setOnline(false);
			window.dispatchEvent(new Event("offline"));
		});

		assert.equal(result.current, true);
	});
});
