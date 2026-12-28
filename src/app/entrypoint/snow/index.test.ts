import { afterEach, describe, expect, it, vi } from "vitest";
import { debounce, getRandomInt } from "./index";

describe("snow helpers", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it("maps Math.random into the requested integer range", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.5);

        expect(getRandomInt(10, 20)).toBe(15);
    });

    it("keeps the upper bound exclusive", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.999);

        expect(getRandomInt(1, 8)).toBe(7);
    });

    it("debounces repeated calls until the wait period finishes", () => {
        vi.useFakeTimers();
        const callback = vi.fn();
        const debounced = debounce(callback, 50);

        debounced();
        debounced();
        vi.advanceTimersByTime(49);

        expect(callback).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);

        expect(callback).toHaveBeenCalledTimes(1);
    });
});
