import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useScroll from "./useScroll.js";

describe("useScroll", () => {
	it("tracks element scroll position and direction", () => {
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
});
