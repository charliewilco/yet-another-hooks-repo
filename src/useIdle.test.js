import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useIdle from "./useIdle.js";

describe("useIdle", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	test("marks the page idle after the timeout and active after activity", () => {
		const { result } = renderHook(() => useIdle(100));

		act(() => {
			mock.timers.tick(100);
		});

		assert.equal(result.current, true);

		act(() => {
			window.dispatchEvent(new Event("mousemove"));
		});

		assert.equal(result.current, false);
	});
});
