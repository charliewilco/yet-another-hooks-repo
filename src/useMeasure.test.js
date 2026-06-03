import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { act, renderHook, waitFor } from "@testing-library/react";
import useMeasure from "./useMeasure.js";

describe("useMeasure", () => {
	it("measures the referenced element", async () => {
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
});
