import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";
import { renderHook } from "@testing-library/react";
import useListener from "./useListener.js";

describe("useListener", () => {
	test("subscribes to an event target", () => {
		const listener = mock.fn();

		renderHook(() => useListener(window, "custom-event", listener));
		window.dispatchEvent(new Event("custom-event"));

		assert.equal(listener.mock.callCount(), 1);
	});

	test("uses the latest listener without resubscribing", () => {
		const target = new EventTarget();
		const addEventListener = target.addEventListener.bind(target);
		const firstListener = mock.fn();
		const secondListener = mock.fn();

		target.addEventListener = mock.fn((...args) => addEventListener(...args));

		const { rerender } = renderHook(
			({ listener }) => useListener(target, "custom-event", listener),
			{ initialProps: { listener: firstListener } },
		);

		rerender({ listener: secondListener });
		target.dispatchEvent(new Event("custom-event"));

		assert.equal(target.addEventListener.mock.callCount(), 1);
		assert.equal(firstListener.mock.callCount(), 0);
		assert.equal(secondListener.mock.callCount(), 1);
	});

	test("removes the listener on unmount", () => {
		const target = new EventTarget();
		const addEventListener = target.addEventListener.bind(target);
		const removeEventListener = target.removeEventListener.bind(target);
		const listener = mock.fn();

		target.addEventListener = mock.fn((...args) => addEventListener(...args));
		target.removeEventListener = mock.fn((...args) => removeEventListener(...args));

		const { unmount } = renderHook(() =>
			useListener(target, "custom-event", listener),
		);

		unmount();
		target.dispatchEvent(new Event("custom-event"));

		assert.equal(target.removeEventListener.mock.callCount(), 1);
		assert.equal(listener.mock.callCount(), 0);
	});

	test("subscribes to React-style ref targets", () => {
		const target = new EventTarget();
		const listener = mock.fn();

		renderHook(() => useListener({ current: target }, "custom-event", listener));
		target.dispatchEvent(new Event("custom-event"));

		assert.equal(listener.mock.callCount(), 1);
	});
});
