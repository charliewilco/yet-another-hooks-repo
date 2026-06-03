export interface CookieOptions {
	domain?: string;
	expires?: Date;
	maxAge?: number;
	path?: string;
	sameSite?: "Strict" | "Lax" | "None";
	secure?: boolean;
}

export type CookieMap = Record<string, string>;

export interface CookiesControls {
	cookies: CookieMap;
	getCookie(name: string): string | undefined;
	refresh(): CookieMap;
	removeCookie(name: string, options?: CookieOptions): void;
	setCookie(name: string, value: string, options?: CookieOptions): void;
}

/**
 * Parses document.cookie-compatible strings into a key/value object.
 */
export function parseCookies(cookieString?: string): CookieMap;

/**
 * Reads, writes, removes, and refreshes browser cookies.
 */
export default function useCookies(): CookiesControls;
