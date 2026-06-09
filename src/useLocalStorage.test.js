import assert from "node:assert/strict";
import { beforeEach, describe, test } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useLocalStorage from "./useLocalStorage.js";

describe("useLocalStorage", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	test("reads, writes, and removes localStorage values", () => {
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

	test("supports functional updates", () => {
		const { result } = renderHook(() => useLocalStorage("count", 1));

		act(() => {
			result.current[1]((currentValue) => currentValue + 1);
		});

		assert.equal(result.current[0], 2);
		assert.equal(JSON.parse(localStorage.getItem("count")), 2);
	});

	test("updates state from storage events for the active key", () => {
		const { result } = renderHook(() => useLocalStorage("name", "Charlie"));

		act(() => {
			window.dispatchEvent(
				new StorageEvent("storage", {
					key: "name",
					newValue: JSON.stringify("Codex"),
				}),
			);
		});

		assert.equal(result.current[0], "Codex");

		act(() => {
			window.dispatchEvent(
				new StorageEvent("storage", {
					key: "other",
					newValue: JSON.stringify("Ignored"),
				}),
			);
		});

		assert.equal(result.current[0], "Codex");
	});
});
