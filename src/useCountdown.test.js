import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useCountdown from "./useCountdown.js";

describe("useCountdown", () => {
	beforeEach(() => {
		mock.timers.enable({ apis: ["setInterval", "setTimeout"], now: 0 });
	});

	afterEach(() => {
		mock.timers.reset();
	});

	test("counts down and calls onComplete", () => {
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

	test("supports manual start, pause, step, interval, and reset", () => {
		const { result } = renderHook(() => useCountdown(5, { interval: 50, step: 2 }));

		assert.deepEqual(
			{ isRunning: result.current.isRunning, seconds: result.current.seconds },
			{ isRunning: false, seconds: 5 },
		);

		act(() => {
			result.current.start();
		});

		act(() => {
			mock.timers.tick(50);
		});

		assert.equal(result.current.seconds, 3);
		assert.equal(result.current.isRunning, true);

		act(() => {
			result.current.pause();
		});

		act(() => {
			mock.timers.tick(50);
		});

		assert.equal(result.current.seconds, 3);
		assert.equal(result.current.isRunning, false);

		act(() => {
			result.current.reset(4);
		});

		assert.deepEqual(
			{ isRunning: result.current.isRunning, seconds: result.current.seconds },
			{ isRunning: false, seconds: 4 },
		);
	});
});
