import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { renderHook } from "@testing-library/react";
import useListener from "./useListener.js";

describe("useListener", () => {
	it("subscribes to an event target", () => {
		const listener = mock.fn();

		renderHook(() => useListener(window, "custom-event", listener));
		window.dispatchEvent(new Event("custom-event"));

		assert.equal(listener.mock.callCount(), 1);
	});
});
