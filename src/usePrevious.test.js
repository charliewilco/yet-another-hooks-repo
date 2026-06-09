import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { renderHook } from "@testing-library/react";
import usePrevious from "./usePrevious.js";

describe("usePrevious", () => {
	test("returns the previous render value", () => {
		const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
			initialProps: { value: "first" },
		});

		assert.equal(result.current, undefined);

		rerender({ value: "second" });

		assert.equal(result.current, "first");
	});
});
