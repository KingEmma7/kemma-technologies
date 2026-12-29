import { afterEach, expect, it, vi } from "vitest";
import { observeSculpture } from "@/components/editions/classic/observe-sculpture";

afterEach(() => vi.unstubAllGlobals());

function fixture(initial: boolean) {
  const media = Object.assign(new EventTarget(), { matches: initial });
  const widen = (matches: boolean) => {
    media.matches = matches;
    media.dispatchEvent(new Event("change"));
  };
  const element = {} as Element;
  const observers: Observer[] = [];
  class Observer {
    constructor(private callback: IntersectionObserverCallback) {
      observers.push(this);
    }
    observe = vi.fn();
    disconnect = vi.fn();
    intersect(isIntersecting = true) {
      this.callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
  }
  vi.stubGlobal("IntersectionObserver", Observer);
  const load = vi.fn();
  const stop = observeSculpture(element, media as MediaQueryList, load);
  return { element, observers, widen, load, stop };
}

it("starts observing when a narrow window becomes eligible for 3D", () => {
  const { element, observers, widen, load, stop } = fixture(false);
  expect(observers).toHaveLength(0);
  widen(true);
  expect(observers[0].observe).toHaveBeenCalledWith(element);
  observers[0].intersect(false);
  expect(load).not.toHaveBeenCalled();
  observers[0].intersect();
  observers[0].intersect();
  expect(load).toHaveBeenCalledOnce();
  stop();
});

it("ignores stale visibility callbacks across resizes and cleanup", () => {
  const { observers, widen, load, stop } = fixture(true);
  widen(false);
  expect(observers[0].disconnect).toHaveBeenCalledOnce();
  widen(true);
  observers[0].intersect();
  stop();
  expect(observers[1].disconnect).toHaveBeenCalledOnce();
  observers[1].intersect();
  widen(false);
  widen(true);
  expect(observers).toHaveLength(2);
  expect(load).not.toHaveBeenCalled();
});
