/**
 * Follow both visibility and viewport changes until loading starts. A desktop
 * window can start narrow, and an old observer may still have queued entries
 * after the window narrows again.
 */
export function observeSculpture(
  element: Element,
  media: MediaQueryList,
  load: () => void,
) {
  let observer: IntersectionObserver | undefined;
  const stopObserving = () => {
    observer?.disconnect();
    observer = undefined;
  };
  const sync = () => {
    if (!media.matches) {
      stopObserving();
      return;
    }
    if (observer) return;
    const current = new IntersectionObserver((entries) => {
      if (observer !== current || !media.matches ||
        !entries.some((entry) => entry.isIntersecting)) return;
      stopObserving();
      load();
    }, { rootMargin: "150px" });
    observer = current;
    current.observe(element);
  };
  media.addEventListener("change", sync);
  sync();
  return () => {
    media.removeEventListener("change", sync);
    stopObserving();
  };
}
