const createMediaQueryList = (query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
});

if (typeof window !== "undefined") {
    Object.defineProperty(window, "matchMedia", {
        configurable: true,
        value: createMediaQueryList,
        writable: true,
    });
}
