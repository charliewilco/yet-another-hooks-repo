import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useViewPortSize from "./useViewPortSize.js";

function setViewport(width, height) {
	Object.defineProperty(window, "innerWidth", {
		configurable: true,
		value: width,
	});
	Object.defineProperty(window, "innerHeight", {
		configurable: true,
		value: height,
	});
}

describe("useViewPortSize", () => {
	test("tracks viewport resize events", () => {
		setViewport(100, 200);
		const { result } = renderHook(() => useViewPortSize());

		assert.deepEqual(result.current, { height: 200, width: 100 });

		act(() => {
			setViewport(300, 400);
			window.dispatchEvent(new Event("resize"));
		});

		assert.deepEqual(result.current, { height: 400, width: 300 });
	});
});
