import assert from "node:assert/strict";
import { beforeEach, describe, test } from "node:test";
import { act, renderHook } from "@testing-library/react";
import useCookies from "./useCookies.js";
import { parseCookies } from "./useCookies.js";

describe("useCookies", () => {
	beforeEach(() => {
		document.cookie.split(";").forEach((cookie) => {
			const name = cookie.split("=")[0].trim();

			if (name) {
				document.cookie = `${name}=; Max-Age=0; Path=/`;
			}
		});
	});

	test("parses cookie strings", () => {
		assert.deepEqual(parseCookies("test1=false; test2=hello%20world"), {
			test1: "false",
			test2: "hello world",
		});
	});

	test("sets and removes cookies", () => {
		const { result } = renderHook(() => useCookies());

		act(() => {
			result.current.setCookie("theme", "dark");
		});

		assert.equal(result.current.getCookie("theme"), "dark");

		act(() => {
			result.current.removeCookie("theme");
		});

		assert.equal(result.current.getCookie("theme"), undefined);
	});
});
