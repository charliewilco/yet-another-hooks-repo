import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useToggle from "./useToggle.js";

describe("useToggle", () => {
	test("toggles and accepts explicit values", () => {
		const { result } = renderHook(() => useToggle(false));

		act(() => {
			result.current[1]();
		});

		assert.equal(result.current[0], true);

		act(() => {
			result.current[1](false);
		});

		assert.equal(result.current[0], false);
	});

	test("accepts functional toggle values and exposes the raw setter", () => {
		const { result } = renderHook(() => useToggle(false));

		act(() => {
			result.current[1]((currentValue) => !currentValue);
		});

		assert.equal(result.current[0], true);

		act(() => {
			result.current[2](false);
		});

		assert.equal(result.current[0], false);
	});
});
