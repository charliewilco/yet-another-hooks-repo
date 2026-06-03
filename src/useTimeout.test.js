import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useTimeout from "./useTimeout.js";

describe("useTimeout", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	it("runs the callback after the delay", () => {
		const callback = mock.fn();

		renderHook(() => useTimeout(callback, 500));

		act(() => {
			mock.timers.tick(500);
		});

		assert.equal(callback.mock.callCount(), 1);
	});
});
