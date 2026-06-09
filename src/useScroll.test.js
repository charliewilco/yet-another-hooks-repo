import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useScroll from "./useScroll.js";

describe("useScroll", () => {
	test("tracks element scroll position and direction", () => {
		const element = document.createElement("div");
		const { result } = renderHook(() => useScroll(element));

		act(() => {
			element.scrollTop = 20;
			element.dispatchEvent(new Event("scroll"));
		});

		assert.deepEqual(result.current, {
			direction: "down",
			x: 0,
			y: 20,
		});
	});

	test("tracks horizontal and upward scroll direction", () => {
		const element = document.createElement("div");
		const { result } = renderHook(() => useScroll(element));

		act(() => {
			element.scrollLeft = 10;
			element.dispatchEvent(new Event("scroll"));
		});

		assert.deepEqual(result.current, {
			direction: "right",
			x: 10,
			y: 0,
		});

		act(() => {
			element.scrollTop = 20;
			element.dispatchEvent(new Event("scroll"));
		});

		act(() => {
			element.scrollTop = 5;
			element.dispatchEvent(new Event("scroll"));
		});

		assert.deepEqual(result.current, {
			direction: "up",
			x: 10,
			y: 5,
		});
	});

	test("removes the scroll listener on unmount", () => {
		const element = document.createElement("div");
		const removeEventListener = element.removeEventListener.bind(element);

		element.removeEventListener = mock.fn((...args) => removeEventListener(...args));

		const { unmount } = renderHook(() => useScroll(element));

		unmount();

		assert.equal(element.removeEventListener.mock.callCount(), 1);
		assert.equal(element.removeEventListener.mock.calls[0].arguments[0], "scroll");
	});
});
