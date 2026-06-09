import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";
import { act, renderHook, waitFor } from "@testing-library/react";
import useMeasure from "./useMeasure.js";

describe("useMeasure", () => {
	test("measures the referenced element", async () => {
		const element = document.createElement("div");
		element.getBoundingClientRect = mock.fn(() => ({
			bottom: 20,
			height: 20,
			left: 0,
			right: 10,
			top: 0,
			width: 10,
			x: 0,
			y: 0,
		}));

		const { result } = renderHook(() => useMeasure());

		act(() => {
			result.current[0](element);
		});

		await waitFor(() => {
			assert.equal(result.current[1].width, 10);
		});
	});

	test("observes and disconnects resize changes", async () => {
		const originalResizeObserver = globalThis.ResizeObserver;
		const observers = [];
		const element = document.createElement("div");
		let width = 10;

		element.getBoundingClientRect = mock.fn(() => ({
			bottom: 20,
			height: 20,
			left: 0,
			right: width,
			top: 0,
			width,
			x: 0,
			y: 0,
		}));

		globalThis.ResizeObserver = class ResizeObserver {
			constructor(callback) {
				this.callback = callback;
				this.disconnect = mock.fn();
				this.observe = mock.fn();
				observers.push(this);
			}
		};

		try {
			const { result, unmount } = renderHook(() => useMeasure());

			act(() => {
				result.current[0](element);
			});

			await waitFor(() => {
				assert.equal(result.current[1].width, 10);
			});

			assert.equal(observers[0].observe.mock.callCount(), 1);
			assert.equal(observers[0].observe.mock.calls[0].arguments[0], element);

			act(() => {
				width = 30;
				observers[0].callback();
			});

			await waitFor(() => {
				assert.equal(result.current[1].width, 30);
			});

			unmount();

			assert.equal(observers[0].disconnect.mock.callCount(), 1);
		} finally {
			globalThis.ResizeObserver = originalResizeObserver;
		}
	});
});
