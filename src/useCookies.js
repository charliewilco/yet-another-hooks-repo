import { useCallback, useState } from "react";

const pairSplitRegExp = /; */;

function tryDecode(value) {
	try {
		return decodeURIComponent(value);
	} catch (_error) {
		return value;
	}
}

function parseCookies(cookieString = "") {
	if (!cookieString) {
		return {};
	}

	return cookieString.split(pairSplitRegExp).reduce((cookies, pair) => {
		const separatorIndex = pair.indexOf("=");

		if (separatorIndex === -1) {
			return cookies;
		}

		const key = tryDecode(pair.slice(0, separatorIndex).trim());
		const value = tryDecode(pair.slice(separatorIndex + 1).trim());

		if (key) {
			cookies[key] = value;
		}

		return cookies;
	}, {});
}

function serializeCookie(name, value, options = {}) {
	const segments = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`];

	if (options.maxAge !== undefined) {
		segments.push(`Max-Age=${options.maxAge}`);
	}

	if (options.expires instanceof Date) {
		segments.push(`Expires=${options.expires.toUTCString()}`);
	}

	if (options.path) {
		segments.push(`Path=${options.path}`);
	}

	if (options.domain) {
		segments.push(`Domain=${options.domain}`);
	}

	if (options.sameSite) {
		segments.push(`SameSite=${options.sameSite}`);
	}

	if (options.secure) {
		segments.push("Secure");
	}

	return segments.join("; ");
}

function readCookies() {
	if (typeof document === "undefined") {
		return {};
	}

	return parseCookies(document.cookie);
}

function useCookies() {
	const [cookies, setCookies] = useState(readCookies);

	const refresh = useCallback(() => {
		const nextCookies = readCookies();
		setCookies(nextCookies);
		return nextCookies;
	}, []);

	const setCookie = useCallback(
		(name, value, options = {}) => {
			if (typeof document === "undefined") {
				return;
			}

			document.cookie = serializeCookie(name, value, { path: "/", ...options });
			refresh();
		},
		[refresh],
	);

	const removeCookie = useCallback(
		(name, options = {}) => {
			setCookie(name, "", {
				path: "/",
				...options,
				expires: new Date(0),
				maxAge: 0,
			});
		},
		[setCookie],
	);

	const getCookie = useCallback((name) => cookies[name], [cookies]);

	return {
		cookies,
		getCookie,
		refresh,
		removeCookie,
		setCookie,
	};
}

export { parseCookies };
export default useCookies;
