import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useToggle from "./useToggle.js";

describe("useToggle", () => {
	it("toggles and accepts explicit values", () => {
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
});
