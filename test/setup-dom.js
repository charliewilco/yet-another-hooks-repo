import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { cleanup } from "@testing-library/react";
import { afterEach } from "node:test";

GlobalRegistrator.register({
	url: "https://example.test/",
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
	cleanup();
});
