import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";
import { renderHook, waitFor } from "@testing-library/react";
import useGeolocation from "./useGeolocation.js";

describe("useGeolocation", () => {
	test("reads and watches the current position", async () => {
		const position = {
			coords: {
				accuracy: 1,
				altitude: null,
				altitudeAccuracy: null,
				heading: null,
				latitude: 40,
				longitude: -73,
				speed: null,
			},
			timestamp: 1,
		};
		const geolocation = {
			clearWatch: mock.fn(),
			getCurrentPosition: mock.fn((success) => success(position)),
			watchPosition: mock.fn(() => 7),
		};

		Object.defineProperty(navigator, "geolocation", {
			configurable: true,
			value: geolocation,
		});

		const { result, unmount } = renderHook(() => useGeolocation());

		await waitFor(() => {
			assert.equal(result.current.loading, false);
		});

		assert.equal(result.current.position, position);
		assert.deepEqual(geolocation.getCurrentPosition.mock.calls[0].arguments[2], {
			enableHighAccuracy: undefined,
			maximumAge: undefined,
			timeout: undefined,
		});

		unmount();
		assert.equal(geolocation.clearWatch.mock.callCount(), 1);
		assert.equal(geolocation.clearWatch.mock.calls[0].arguments[0], 7);
	});

	test("returns an error when the Geolocation API is unavailable", async () => {
		Object.defineProperty(navigator, "geolocation", {
			configurable: true,
			value: undefined,
		});

		const { result } = renderHook(() => useGeolocation());

		await waitFor(() => {
			assert.equal(result.current.loading, false);
		});

		assert.match(result.current.error.message, /Geolocation API is not available/);
		assert.equal(result.current.position, null);
	});

	test("stores geolocation request failures", async () => {
		const requestError = new Error("permission denied");
		Object.defineProperty(navigator, "geolocation", {
			configurable: true,
			value: {
				getCurrentPosition: mock.fn((_success, error) => error(requestError)),
			},
		});

		const { result } = renderHook(() => useGeolocation());

		await waitFor(() => {
			assert.equal(result.current.loading, false);
		});

		assert.equal(result.current.error, requestError);
		assert.equal(result.current.position, null);
	});
});
