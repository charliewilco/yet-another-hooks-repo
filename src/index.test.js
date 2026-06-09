import assert from "node:assert/strict";
import { describe, test } from "node:test";
import * as hooks from "./index.js";

const expectedExports = [
	"DarkModeStorageKey",
	"debounce",
	"default",
	"parseCookies",
	"useClipboard",
	"useCookies",
	"useCountdown",
	"useDarkMode",
	"useDebounce",
	"useDebouncedCallback",
	"useGeolocation",
	"useIdle",
	"useKeyPress",
	"useListener",
	"useLocalStorage",
	"useMeasure",
	"useMedia",
	"useOffline",
	"usePrevious",
	"useScroll",
	"useTimeout",
	"useToggle",
	"useViewPortSize",
	"useViewportSize",
];

describe("index exports", () => {
	test("exports the package API from the root entry", () => {
		assert.deepEqual(Object.keys(hooks).sort(), expectedExports);
	});

	test("keeps the default export in sync with named exports", () => {
		for (const name of expectedExports) {
			if (name === "default") {
				continue;
			}

			assert.equal(hooks.default[name], hooks[name]);
		}
	});
});
