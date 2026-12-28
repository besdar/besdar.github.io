import mdx from "@mdx-js/rollup";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [{ enforce: "pre", ...mdx({ jsxImportSource: "preact" }) }],
    test: {
        clearMocks: true,
        environment: "jsdom",
        include: ["{build,src,test}/**/*.test.{mjs,ts,tsx}", "*.test.{mjs,ts,tsx}"],
        setupFiles: ["./test/setup.ts"],
    },
});
