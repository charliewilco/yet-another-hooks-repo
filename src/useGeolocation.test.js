import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { renderHook, waitFor } from "@testing-library/react";
import useGeolocation from "./useGeolocation.js";

describe("useGeolocation", () => {
	it("reads and watches the current position", async () => {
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

		unmount();
		assert.equal(geolocation.clearWatch.mock.callCount(), 1);
		assert.equal(geolocation.clearWatch.mock.calls[0].arguments[0], 7);
	});
});
