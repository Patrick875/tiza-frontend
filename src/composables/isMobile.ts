import { ref, onMounted, onUnmounted } from "vue";

export function useIsMobile() {
  const MOBILE_BREAKPOINT = 768;

  const isMobile = ref<boolean>(false);
  const query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  const onChange = (event: MediaQueryListEvent) => {
    isMobile.value = event.matches;
  };

  onMounted(() => {
    isMobile.value = query.matches;
    query.addEventListener("change", onChange);
  });
  onUnmounted(() => {
    query.removeEventListener("change", onChange);
  });

  return {
    isMobile,
  };
}
