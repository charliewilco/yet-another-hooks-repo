import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useMedia from "./useMedia.js";

function mockMatchMedia(initialMatches) {
	let listener;
	const mediaQueryList = {
		addEventListener: mock.fn((_eventName, nextListener) => {
			listener = nextListener;
		}),
		matches: initialMatches,
		removeEventListener: mock.fn(),
	};

	Object.defineProperty(window, "matchMedia", {
		configurable: true,
		value: mock.fn(() => mediaQueryList),
	});

	return {
		change(matches) {
			mediaQueryList.matches = matches;
			listener({ matches });
		},
		mediaQueryList,
	};
}

function mockLegacyMatchMedia(initialMatches) {
	let listener;
	const mediaQueryList = {
		addListener: mock.fn((nextListener) => {
			listener = nextListener;
		}),
		matches: initialMatches,
		removeListener: mock.fn(),
	};

	Object.defineProperty(window, "matchMedia", {
		configurable: true,
		value: mock.fn(() => mediaQueryList),
	});

	return {
		change(matches) {
			mediaQueryList.matches = matches;
			listener({ matches });
		},
		mediaQueryList,
	};
}

describe("useMedia", () => {
	test("tracks media query changes", () => {
		const media = mockMatchMedia(false);
		const { result } = renderHook(() => useMedia("(min-width: 1px)"));

		assert.equal(result.current, false);

		act(() => {
			media.change(true);
		});

		assert.equal(result.current, true);
	});

	test("removes modern change listeners on unmount", () => {
		const media = mockMatchMedia(false);
		const { unmount } = renderHook(() => useMedia("(min-width: 1px)"));

		unmount();

		assert.equal(media.mediaQueryList.removeEventListener.mock.callCount(), 1);
		assert.equal(
			media.mediaQueryList.removeEventListener.mock.calls[0].arguments[0],
			"change",
		);
	});

	test("supports legacy media query listeners", () => {
		const media = mockLegacyMatchMedia(false);
		const { result, unmount } = renderHook(() => useMedia("(min-width: 1px)"));

		act(() => {
			media.change(true);
		});

		assert.equal(result.current, true);

		unmount();

		assert.equal(media.mediaQueryList.removeListener.mock.callCount(), 1);
	});
});
