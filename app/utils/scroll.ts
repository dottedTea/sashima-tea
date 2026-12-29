const enableScroll = () => {
  document.body.style.overflow = "";
  document.body.style.height = "";
};

const disableScroll = () => {
  document.body.style.overflow = "hidden";
  document.body.style.height = "100vh";
};

const getScrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

export { enableScroll, disableScroll, getScrollBehavior };
