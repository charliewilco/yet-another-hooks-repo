import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useDarkMode from "./useDarkMode.js";
import { DarkModeStorageKey } from "./useDarkMode.js";

function mockMatchMedia(matches) {
	Object.defineProperty(window, "matchMedia", {
		configurable: true,
		value: mock.fn(() => ({
			addEventListener: mock.fn(),
			matches,
			removeEventListener: mock.fn(),
		})),
	});
}

describe("useDarkMode", () => {
	beforeEach(() => {
		localStorage.clear();
		document.documentElement.className = "";
		mockMatchMedia(false);
	});

	test("toggles the root class and stores the preference", () => {
		const { result } = renderHook(() => useDarkMode("night"));

		assert.equal(result.current[0], false);

		act(() => {
			result.current[1]();
		});

		assert.equal(result.current[0], true);
		assert.equal(document.documentElement.classList.contains("night"), true);
		assert.equal(localStorage.getItem(DarkModeStorageKey), "true");
	});
});
