import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useTimeout from "./useTimeout.js";

describe("useTimeout", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	test("runs the callback after the delay", () => {
		const callback = mock.fn();

		renderHook(() => useTimeout(callback, 500));

		act(() => {
			mock.timers.tick(500);
		});

		assert.equal(callback.mock.callCount(), 1);
	});

	test("does not run when cleared", () => {
		const callback = mock.fn();
		const { result } = renderHook(() => useTimeout(callback, 500));

		act(() => {
			result.current.clear();
			mock.timers.tick(500);
		});

		assert.equal(callback.mock.callCount(), 0);
	});

	test("resets the delay and uses the latest callback", () => {
		const firstCallback = mock.fn();
		const secondCallback = mock.fn();
		const { result, rerender } = renderHook(
			({ callback }) => useTimeout(callback, 500),
			{ initialProps: { callback: firstCallback } },
		);

		act(() => {
			mock.timers.tick(250);
			rerender({ callback: secondCallback });
			result.current.reset();
			mock.timers.tick(499);
		});

		assert.equal(firstCallback.mock.callCount(), 0);
		assert.equal(secondCallback.mock.callCount(), 0);

		act(() => {
			mock.timers.tick(1);
		});

		assert.equal(firstCallback.mock.callCount(), 0);
		assert.equal(secondCallback.mock.callCount(), 1);
	});

	test("does not schedule a timeout for nullish delays", () => {
		const callback = mock.fn();

		renderHook(() => useTimeout(callback, null));

		act(() => {
			mock.timers.tick(1000);
		});

		assert.equal(callback.mock.callCount(), 0);
	});
});
