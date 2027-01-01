const enableScroll = () => {
  document.documentElement.style.overflow = "";
};

const disableScroll = () => {
  document.documentElement.style.overflow = "hidden";
};

const getScrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

export { enableScroll, disableScroll, getScrollBehavior };
