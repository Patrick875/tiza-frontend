<template>
  <div v-if="isLoading" :class="wrapperClass">
    <!-- Overlay mode -->
    <div v-if="variant === 'overlay'" class="loader-overlay">
      <div class="loader-card">
        <SpinnerIcon
          v-if="type === 'spinner'"
          :size="iconSize"
          :color="color"
        />
        <DotsIcon v-else-if="type === 'dots'" :color="color" />
        <PulseIcon
          v-else-if="type === 'pulse'"
          :size="iconSize"
          :color="color"
        />
        <p v-if="message" class="loader-message">{{ message }}</p>
      </div>
    </div>

    <!-- Skeleton mode -->
    <div v-else-if="variant === 'skeleton'" class="skeleton-wrapper">
      <slot name="skeleton">
        <!-- Default skeleton: card grid -->
        <div
          class="skeleton-grid"
          :style="{ gridTemplateColumns: `repeat(${skeletonCols}, 1fr)` }"
        >
          <div v-for="n in skeletonCount" :key="n" class="skeleton-card">
            <div class="skeleton-image shimmer" />
            <div class="skeleton-body">
              <div class="skeleton-line shimmer" style="width: 60%" />
              <div class="skeleton-line shimmer" style="width: 85%" />
              <div class="skeleton-line shimmer short" style="width: 40%" />
            </div>
          </div>
        </div>
      </slot>
    </div>

    <!-- Inline / default mode -->
    <div v-else class="loader-inline">
      <SpinnerIcon v-if="type === 'spinner'" :size="iconSize" :color="color" />
      <DotsIcon v-else-if="type === 'dots'" :color="color" />
      <PulseIcon v-else-if="type === 'pulse'" :size="iconSize" :color="color" />
      <p v-if="message" class="loader-message">{{ message }}</p>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { computed } from "vue";

export type LoaderVariant = "inline" | "overlay" | "skeleton";
export type LoaderType = "spinner" | "dots" | "pulse";
export type LoaderSize = "sm" | "md" | "lg";

interface Props {
  isLoading: boolean;
  variant?: LoaderVariant;
  type?: LoaderType;
  size?: LoaderSize;
  color?: string;
  message?: string;
  fullscreen?: boolean;
  skeletonCount?: number;
  skeletonCols?: number;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "inline",
  type: "spinner",
  size: "md",
  color: "#00867b",
  message: "",
  fullscreen: false,
  skeletonCount: 6,
  skeletonCols: 3,
});

const iconSize = computed(() =>
  props.size === "sm" ? 20 : props.size === "lg" ? 52 : 36,
);

const wrapperClass = computed(() => [
  "app-loader",
  `loader--${props.size}`,
  props.fullscreen && props.variant === "overlay" ? "loader--fullscreen" : "",
]);
</script>

<!-- Sub-components inlined -->
<script lang="ts">
import { defineComponent, h } from "vue";

// Spinner
export const SpinnerIcon = defineComponent({
  props: {
    size: { type: Number, default: 36 },
    color: { type: String, default: "#00867b" },
  },
  setup(props) {
    return () =>
      h(
        "svg",
        {
          width: props.size,
          height: props.size,
          viewBox: "0 0 50 50",
          class: "spin",
          style: `flex-shrink:0`,
        },
        [
          h("circle", {
            cx: 25,
            cy: 25,
            r: 20,
            fill: "none",
            stroke: "#e5e7eb",
            "stroke-width": 4,
          }),
          h("circle", {
            cx: 25,
            cy: 25,
            r: 20,
            fill: "none",
            stroke: props.color,
            "stroke-width": 4,
            "stroke-linecap": "round",
            "stroke-dasharray": "80 45",
          }),
        ],
      );
  },
});

// Dots
export const DotsIcon = defineComponent({
  props: { color: { type: String, default: "#00867b" } },
  setup(props) {
    return () =>
      h(
        "div",
        { class: "dots-wrapper" },
        [0, 1, 2].map((i) =>
          h("span", {
            class: "dot",
            style: `background:${props.color}; animation-delay:${i * 0.15}s`,
          }),
        ),
      );
  },
});

// Pulse
export const PulseIcon = defineComponent({
  props: {
    size: { type: Number, default: 36 },
    color: { type: String, default: "#00867b" },
  },
  setup(props) {
    return () =>
      h("div", {
        class: "pulse-ring",
        style: `width:${props.size}px; height:${props.size}px; border-color:${props.color}`,
      });
  },
});
</script>

<style scoped>
/* ── Layout ── */
.app-loader {
  width: 100%;
}

.loader-inline {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 2rem 1rem;
  width: 100%;
}

.loader-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.loader--fullscreen .loader-overlay {
  position: fixed;
}

.loader-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 2rem 2.5rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}

.loader-message {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  text-align: center;
}

/* ── Spinner ── */
.spin {
  animation: rotate 0.9s linear infinite;
}
@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}

/* ── Dots ── */
.dots-wrapper {
  display: flex;
  gap: 6px;
  align-items: center;
}
.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  animation: bounce 0.6s ease-in-out infinite alternate;
}
@keyframes bounce {
  from {
    transform: translateY(0);
    opacity: 0.5;
  }
  to {
    transform: translateY(-8px);
    opacity: 1;
  }
}

/* ── Pulse ── */
.pulse-ring {
  border-radius: 50%;
  border: 3px solid;
  animation: pulse 1.1s ease-out infinite;
}
@keyframes pulse {
  0% {
    transform: scale(0.85);
    opacity: 1;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}

/* ── Skeleton ── */
.skeleton-wrapper {
  width: 100%;
  padding: 0.5rem 0;
}

.skeleton-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 1024px) {
  .skeleton-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}
@media (max-width: 640px) {
  .skeleton-grid {
    grid-template-columns: 1fr !important;
  }
}

.skeleton-card {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f3f4f6;
  background: #fff;
}

.skeleton-image {
  width: 100%;
  height: 180px;
  background: #e5e7eb;
}

@media (max-width: 640px) {
  .skeleton-image {
    height: 200px;
  }
}

.skeleton-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-line {
  height: 12px;
  border-radius: 6px;
  background: #e5e7eb;
}
.skeleton-line.short {
  height: 10px;
}

/* ── Shimmer ── */
.shimmer {
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}
@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

/* ── Sizes ── */
.loader--sm .loader-inline {
  padding: 1rem;
  gap: 8px;
}
.loader--lg .loader-inline {
  padding: 3rem 1rem;
  gap: 16px;
}
.loader--sm .loader-message {
  font-size: 0.75rem;
}
.loader--lg .loader-message {
  font-size: 1rem;
}
</style>
