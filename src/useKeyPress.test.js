import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useKeyPress from "./useKeyPress.js";

describe("useKeyPress", () => {
	test("tracks whether a key is pressed", () => {
		const { result } = renderHook(() => useKeyPress("k"));

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keydown", { key: "k" }));
		});

		assert.equal(result.current, true);

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keyup", { key: "k" }));
		});

		assert.equal(result.current, false);
	});

	test("accepts key arrays", () => {
		const { result } = renderHook(() => useKeyPress(["a", "b"]));

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keydown", { key: "b" }));
		});

		assert.equal(result.current, true);

		act(() => {
			window.dispatchEvent(new KeyboardEvent("keyup", { key: "b" }));
		});

		assert.equal(result.current, false);
	});

	test("accepts key predicates and custom targets", () => {
		const target = new EventTarget();
		const { result } = renderHook(() =>
			useKeyPress((event) => event.key.startsWith("Arrow"), target),
		);

		act(() => {
			target.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
		});

		assert.equal(result.current, true);
	});
});
