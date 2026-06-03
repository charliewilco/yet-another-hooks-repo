import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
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

	it("returns the previous value until the delay passes", () => {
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

	it("debounces callback calls", () => {
		const callback = mock.fn();
		const debounced = debounce(callback, 100);

		debounced("first");
		debounced("second");
		mock.timers.tick(100);

		assert.equal(callback.mock.callCount(), 1);
		assert.equal(callback.mock.calls[0].arguments[0], "second");
	});

	it("keeps the debounced hook callback stable", () => {
		const callback = mock.fn();
		const { result } = renderHook(() => useDebouncedCallback(callback, 100));

		act(() => {
			result.current("value");
			mock.timers.tick(100);
		});

		assert.equal(callback.mock.calls[0].arguments[0], "value");
	});
});
