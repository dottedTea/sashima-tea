const DEFAULT_HEADER_HEIGHT = 80;

/**
 * 固定ヘッダー直下のセンチネル要素を監視し、バーが sticky 吸着しているかを返す
 */
export const useStickySentinel = (headerHeight = DEFAULT_HEADER_HEIGHT) => {
  const sentinelRef = ref<HTMLElement | null>(null);
  const isSticky = ref(false);

  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!sentinelRef.value || typeof IntersectionObserver === "undefined") {
      return;
    }
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        isSticky.value =
          !entry.isIntersecting && entry.boundingClientRect.top < headerHeight;
      },
      { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(sentinelRef.value);
  });

  onUnmounted(() => {
    observer?.disconnect();
    observer = null;
  });

  return { sentinelRef, isSticky };
};
