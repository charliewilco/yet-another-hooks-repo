import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useDebounce from "./useDebounce.js";
import { debounce, useDebouncedCallback } from "./useDebounce.js";

describe("useDebounce", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	test("returns the previous value until the delay passes", () => {
		const { result, rerender } = renderHook(({ value }) => useDebounce(value, 100), {
			initialProps: { value: "first" },
		});

		rerender({ value: "second" });
		assert.equal(result.current, "first");

		act(() => {
			mock.timers.tick(100);
		});

		assert.equal(result.current, "second");
	});

	test("debounces callback calls", () => {
		const callback = mock.fn();
		const debounced = debounce(callback, 100);

		debounced("first");
		debounced("second");
		mock.timers.tick(100);

		assert.equal(callback.mock.callCount(), 1);
		assert.equal(callback.mock.calls[0].arguments[0], "second");
	});

	test("can cancel pending callback calls", () => {
		const callback = mock.fn();
		const debounced = debounce(callback, 100);

		debounced("value");
		debounced.cancel();
		mock.timers.tick(100);

		assert.equal(callback.mock.callCount(), 0);
	});

	test("can flush pending callback calls", () => {
		const callback = mock.fn(() => "done");
		const debounced = debounce(callback, 100);

		debounced("value");
		const result = debounced.flush();
		mock.timers.tick(100);

		assert.equal(result, "done");
		assert.equal(callback.mock.callCount(), 1);
		assert.equal(callback.mock.calls[0].arguments[0], "value");
	});

	test("supports leading calls without trailing calls", () => {
		const callback = mock.fn(() => "now");
		const debounced = debounce(callback, 100, {
			leading: true,
			trailing: false,
		});

		const result = debounced("value");
		mock.timers.tick(100);

		assert.equal(result, "now");
		assert.equal(callback.mock.callCount(), 1);
		assert.equal(callback.mock.calls[0].arguments[0], "value");
	});

	test("keeps the debounced hook callback stable", () => {
		const callback = mock.fn();
		const { result } = renderHook(() => useDebouncedCallback(callback, 100));

		act(() => {
			result.current("value");
			mock.timers.tick(100);
		});

		assert.equal(callback.mock.calls[0].arguments[0], "value");
	});

	test("calls the latest hook callback after rerender", () => {
		const firstCallback = mock.fn();
		const secondCallback = mock.fn();
		const { result, rerender } = renderHook(
			({ callback }) => useDebouncedCallback(callback, 100),
			{ initialProps: { callback: firstCallback } },
		);

		rerender({ callback: secondCallback });

		act(() => {
			result.current("value");
			mock.timers.tick(100);
		});

		assert.equal(firstCallback.mock.callCount(), 0);
		assert.equal(secondCallback.mock.callCount(), 1);
		assert.equal(secondCallback.mock.calls[0].arguments[0], "value");
	});
});
