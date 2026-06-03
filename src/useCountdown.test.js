import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useCountdown from "./useCountdown.js";

describe("useCountdown", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setInterval", "setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	it("counts down and calls onComplete", () => {
		const onComplete = mock.fn();
		const { result } = renderHook(() =>
			useCountdown(2, { autoStart: true, onComplete }),
		);

		act(() => {
			mock.timers.tick(2000);
		});

		assert.equal(result.current.seconds, 0);
		assert.equal(result.current.isRunning, false);
		assert.equal(onComplete.mock.callCount(), 1);
	});
});
