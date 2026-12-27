const enableScroll = () => {
  document.body.style.overflow = "";
  document.body.style.height = "";
};

const disableScroll = () => {
  document.body.style.overflow = "hidden";
  document.body.style.height = "100vh";
};

export { enableScroll, disableScroll };
