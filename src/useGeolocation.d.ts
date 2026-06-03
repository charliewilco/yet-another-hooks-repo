export interface GeolocationHookState {
	error: GeolocationPositionError | Error | null;
	loading: boolean;
	position: GeolocationPosition | null;
}

/**
 * Reads the current geolocation and subscribes to later position changes.
 */
export default function useGeolocation(
	options?: PositionOptions,
): GeolocationHookState;
