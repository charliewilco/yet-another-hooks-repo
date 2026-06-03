import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useLocalStorage from "./useLocalStorage.js";

describe("useLocalStorage", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it("reads, writes, and removes localStorage values", () => {
		const { result } = renderHook(() => useLocalStorage("name", "Charlie"));

		assert.equal(result.current[0], "Charlie");

		act(() => {
			result.current[1]("Codex");
		});

		assert.equal(result.current[0], "Codex");
		assert.equal(JSON.parse(localStorage.getItem("name")), "Codex");

		act(() => {
			result.current[2]();
		});

		assert.equal(result.current[0], undefined);
		assert.equal(localStorage.getItem("name"), null);
	});
});
