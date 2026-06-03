# Yet Another Hooks Repo

A small ESM React hooks package with plain JavaScript runtime files and
hand-authored TypeScript declarations.

Each hook follows the same source pattern:

```text
src/useHookName.js
src/useHookName.test.js
src/useHookName.d.ts
```

The `.js` file is the published ESM runtime, the `.test.js` file runs with
Node's built-in test runner, and the `.d.ts` file is the public TypeScript
contract.

## Install

```sh
npm install @charliewilco/yahr
```

React and React DOM are peer dependencies:

```sh
npm install react react-dom
```

## Usage

```js
import { useLocalStorage, useToggle } from "@charliewilco/yahr";

function Preferences() {
	const [theme, setTheme, removeTheme] = useLocalStorage("theme", "system");
	const [open, toggleOpen] = useToggle(false);

	return null;
}
```

Direct hook imports are also supported:

```js
import useMedia from "@charliewilco/yahr/useMedia";
```

TypeScript projects get declarations from the adjacent `.d.ts` files.

## Hooks

| Hook              | Description                                                           |
| ----------------- | --------------------------------------------------------------------- |
| `useClipboard`    | Copies text with the Clipboard API and returns copy state.            |
| `useCookies`      | Reads, writes, removes, and refreshes browser cookies.                |
| `useCountdown`    | Counts down from a number of seconds with start, pause, and reset.    |
| `useDarkMode`     | Syncs dark mode with `matchMedia`, localStorage, and a root class.    |
| `useDebounce`     | Debounces values; also exports `debounce` and `useDebouncedCallback`. |
| `useGeolocation`  | Reads current geolocation and watches for position updates.           |
| `useIdle`         | Returns `true` after a period with no configured activity events.     |
| `useKeyPress`     | Tracks whether a key, key list, or key predicate is pressed.          |
| `useListener`     | Subscribes an event listener to an `EventTarget` or React ref.        |
| `useLocalStorage` | Syncs state with localStorage using JSON serialization.               |
| `useMeasure`      | Measures the latest bounding client rect for a callback ref.          |
| `useMedia`        | Subscribes to a media query.                                          |
| `useOffline`      | Tracks browser online/offline state.                                  |
| `usePrevious`     | Returns the value from the previous render.                           |
| `useScroll`       | Tracks scroll coordinates and last scroll direction.                  |
| `useTimeout`      | Runs the latest callback after a delay with clear/reset controls.     |
| `useToggle`       | Manages a boolean with toggle, explicit set, and raw setter helpers.  |
| `useViewPortSize` | Tracks viewport width and height.                                     |

## Hook Reference

### `useClipboard(value?)`

Copies text through `navigator.clipboard.writeText`.

```js
import useClipboard from "@charliewilco/yahr/useClipboard";

const [copy, clipboard] = useClipboard("Hello");
await copy();
await copy("Override text");
```

Returns `[copy, state]`. `state` is `{ copied, error, value }`. `copy` throws
when the Clipboard API is unavailable or the write fails, so callers can show a
real failure state instead of silently pretending the copy worked.

### `useCookies()`

Reads `document.cookie`, writes cookies, removes cookies, and refreshes local
cookie state.

```js
import useCookies, { parseCookies } from "@charliewilco/yahr/useCookies";

const { cookies, getCookie, setCookie, removeCookie, refresh } = useCookies();

setCookie("theme", "dark", { sameSite: "Lax" });
removeCookie("theme");
```

Returns `{ cookies, getCookie, refresh, removeCookie, setCookie }`.
`parseCookies(cookieString)` is exported for non-React parsing and tests.

### `useCountdown(initialSeconds, options?)`

Counts down in second-sized steps by default.

```js
import useCountdown from "@charliewilco/yahr/useCountdown";

const countdown = useCountdown(30, {
	autoStart: true,
	onComplete: () => console.log("done"),
});

countdown.pause();
countdown.start();
countdown.reset(10);
```

Returns `{ seconds, isRunning, start, pause, reset }`. Options are
`autoStart`, `interval`, `step`, and `onComplete`.

### `useDarkMode(className?)`

Syncs a boolean dark-mode preference with `matchMedia`, localStorage, and a
class on `document.documentElement`.

```js
import useDarkMode from "@charliewilco/yahr/useDarkMode";

const [enabled, toggleDarkMode, setDarkMode] = useDarkMode("dark");
```

Returns `[enabled, toggle, setEnabled]`. The storage key is exported as
`DarkModeStorageKey`.

### `useDebounce(value, wait?)`

Returns a value only after it has stopped changing for the requested delay.

```js
import useDebounce, {
	debounce,
	useDebouncedCallback,
} from "@charliewilco/yahr/useDebounce";

const debouncedSearch = useDebounce(search, 250);
const save = useDebouncedCallback((value) => persist(value), 500);
```

`debounce(callback, wait, options)` is also exported. Debounced functions expose
`cancel()` and `flush()`. Options are `leading` and `trailing`.

### `useGeolocation(options?)`

Reads the current browser geolocation and watches for later position changes.

```js
import useGeolocation from "@charliewilco/yahr/useGeolocation";

const { loading, error, position } = useGeolocation({
	enableHighAccuracy: true,
});
```

Returns `{ loading, error, position }`. If the Geolocation API is unavailable,
`error` is set and `loading` becomes `false`.

### `useIdle(timeout?, events?)`

Returns `true` after no configured activity event occurs for the timeout.

```js
import useIdle from "@charliewilco/yahr/useIdle";

const isIdle = useIdle(60_000);
```

The default events include keyboard, pointer, scroll, touch, and wheel activity.

### `useKeyPress(key, target?)`

Tracks whether a key is currently pressed.

```js
import useKeyPress from "@charliewilco/yahr/useKeyPress";

const isEscapePressed = useKeyPress("Escape");
const isArrowPressed = useKeyPress(["ArrowLeft", "ArrowRight"]);
```

`key` can be a string, a string array, or a predicate that receives the
`KeyboardEvent`.

### `useListener(target, eventName, listener, options?)`

Subscribes an event listener and keeps the latest callback without forcing a
resubscribe every render.

```js
import useListener from "@charliewilco/yahr/useListener";

useListener(window, "resize", () => {
	console.log(window.innerWidth);
});
```

`target` can be an `EventTarget` or a React ref object.

### `useLocalStorage(key, initialValue?)`

Syncs a React value with localStorage using JSON serialization.

```js
import useLocalStorage from "@charliewilco/yahr/useLocalStorage";

const [name, setName, removeName] = useLocalStorage("name", "Charlie");

setName("Codex");
removeName();
```

Returns `[value, setValue, removeValue]`. Passing `undefined` to `setValue`
removes the localStorage entry.

### `useMeasure()`

Returns a callback ref and the element's latest bounding client rect.

```js
import useMeasure from "@charliewilco/yahr/useMeasure";

const [ref, rect] = useMeasure();

return <section ref={ref}>{rect.width}</section>;
```

The rect is updated with `ResizeObserver` when available.

### `useMedia(query, defaultValue?)`

Subscribes to a media query.

```js
import useMedia from "@charliewilco/yahr/useMedia";

const isNarrow = useMedia("(max-width: 640px)");
```

Returns `defaultValue` during non-browser rendering.

### `useOffline()`

Tracks browser online/offline events.

```js
import useOffline from "@charliewilco/yahr/useOffline";

const offline = useOffline();
```

Returns `true` when `navigator.onLine` is `false`.

### `usePrevious(value)`

Returns the value from the previous render.

```js
import usePrevious from "@charliewilco/yahr/usePrevious";

const previousCount = usePrevious(count);
```

Returns `undefined` on the first render.

### `useScroll(target?)`

Tracks scroll coordinates and the latest direction.

```js
import useScroll from "@charliewilco/yahr/useScroll";

const { x, y, direction } = useScroll();
```

Pass a scrollable element or React ref to track an element instead of `window`.

### `useTimeout(callback, delay?)`

Runs the latest callback after a delay and exposes controls.

```js
import useTimeout from "@charliewilco/yahr/useTimeout";

const { clear, reset } = useTimeout(() => {
	console.log("done");
}, 500);
```

Pass `null` or `undefined` as the delay to keep the timeout disabled.

### `useToggle(initialValue?)`

Manages a boolean with ergonomic toggle helpers.

```js
import useToggle from "@charliewilco/yahr/useToggle";

const [open, toggleOpen, setOpen] = useToggle(false);

toggleOpen();
toggleOpen(false);
setOpen(true);
```

Returns `[value, toggle, setValue]`.

### `useViewPortSize()`

Tracks `window.innerWidth` and `window.innerHeight`.

```js
import useViewPortSize from "@charliewilco/yahr/useViewPortSize";

const { width, height } = useViewPortSize();
```

`useViewportSize` is also exported as a spelling alias.

## Development

```sh
npm ci
npm run check
```

`npm run check` runs:

- `npm run format:check`
- `npm run check:types`
- `npm test`

Tests use Node's built-in test runner:

```sh
node --import ./test/setup-dom.js --test "src/*.test.js"
```

The Happy DOM setup import provides browser globals for React hook tests while
keeping the runner itself on Node's native `node:test` module.

## GitHub Actions

The CI workflow runs on push and pull request with Node 24:

```text
npm ci
npm run check
```
