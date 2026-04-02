import { defineConfig } from "vite";

export default defineConfig({
	base: "/frameworks/keyed/dreamland/dist/",
	build: {
		modulePreload: { polyfill: false }
	}
});
