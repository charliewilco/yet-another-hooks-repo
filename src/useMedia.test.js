import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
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
	};
}

describe("useMedia", () => {
	it("tracks media query changes", () => {
		const media = mockMatchMedia(false);
		const { result } = renderHook(() => useMedia("(min-width: 1px)"));

		assert.equal(result.current, false);

		act(() => {
			media.change(true);
		});

		assert.equal(result.current, true);
	});
});
