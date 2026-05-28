<template>
  <div
    data-testid="image-viewer"
    class="w-full space-y-4 h-[50vh] md:h-[80vh] flex flex-col"
  >
    <div
      data-testid="image-viewer--selected"
      class="w-full h-[40vh] md:h-[60vh] rounded-md shadow-md relative bg-gray-100"
    >
      <!-- Image area: clips only image + lens -->
      <div
        class="w-full h-full overflow-hidden relative rounded-md"
        :class="{ 'cursor-zoom-in': props.allowZoomingEffect }"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
      >
        <img
          :src="selectedImage"
          class="object-cover w-full h-full select-none pointer-events-none"
          draggable="false"
          loading="lazy"
          decoding="async"
        />

        <!-- Lens rectangle -->
        <div
          v-if="props.allowZoomingEffect && showLens"
          class="absolute border-2 border-white/90 bg-white/20 pointer-events-none z-20"
          :style="lensStyle"
        />

        <!-- Navigation -->
        <button
          v-if="!props.isSingle && props.images.length > 1"
          class="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center backdrop-blur-sm z-30"
          @click.stop="navigateImage(-1)"
        >
          ‹
        </button>

        <button
          v-if="!props.isSingle && props.images.length > 1"
          class="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center backdrop-blur-sm z-30"
          @click.stop="navigateImage(1)"
        >
          ›
        </button>

        <div
          v-if="!props.isSingle && props.images.length > 1"
          class="absolute top-3 left-3 bg-black/40 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none z-30"
        >
          {{ selectedIndex + 1 }} / {{ props.images.length }}
        </div>
      </div>

      <!-- Zoom preview: outside clipped area -->
      <div
        v-if="props.allowZoomingEffect && showLens"
        class="absolute left-full top-0 ml-4 overflow-hidden bg-white shadow-xl rounded-md z-50 border"
        :style="{
          width: `${lensSize}px`,
          height: `${lensSize}px`,
        }"
      >
        <div class="w-full h-full" :style="zoomPreviewStyle"></div>
      </div>
    </div>

    <!-- Thumbnails -->
    <div
      v-if="!props.isSingle"
      data-testid="image-viewer--otherImages"
      class="h-[10vh] md:h-[20vh] flex flex-row gap-4 items-center"
    >
      <div
        v-for="(image, index) in props.images"
        :key="image.src + index"
        @click="selectImage(image.src, index)"
        class="h-full shadow-md cursor-pointer relative group transition-all duration-200 ease-in-out flex-1 rounded-md overflow-hidden"
        :class="
          selectedIndex === index
            ? 'ring-2 ring-primary ring-offset-2 brightness-100'
            : 'brightness-75 hover:brightness-100'
        "
      >
        <div
          class="bg-gray-100/60 w-full h-full hidden group-hover:block absolute z-3"
        ></div>
        <img
          :src="image.src"
          alt=""
          class="object-cover w-full h-full"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Image } from "@/types";
import { computed, ref } from "vue";

interface Props {
  images: Image[];
  isSingle: boolean;
  allowZoomingEffect: boolean;
  zoomScale?: number;
}

const props = withDefaults(defineProps<Props>(), {
  images: () =>
    [
      { src: "https://picsum.photos/seed/9bckqVo/2506/506" },
      { src: "https://picsum.photos/seed/Km7oFxLV/3439/3931" },
      { src: "https://picsum.photos/seed/7Y8JuF43Vn/3609/3835" },
      { src: "https://picsum.photos/seed/o534NGF/38/331" },
    ] as Image[],
  isSingle: false,
  allowZoomingEffect: true,
  zoomScale: 8,
});

const selectedIndex = ref(0);
const selectedImage = ref<string>(props.images?.[0]?.src ?? "");

const mouseX = ref(50);
const mouseY = ref(50);

const showLens = ref(false);

const lensX = ref(0);
const lensY = ref(0);

const lensSize = 180;

const lensStyle = computed(() => ({
  width: `${lensSize}px`,
  height: `${lensSize}px`,
  left: `${lensX.value}px`,
  top: `${lensY.value}px`,
}));

const zoomPreviewStyle = computed(() => ({
  backgroundImage: `url(${selectedImage.value})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: `${props.zoomScale * 100}%`,
  backgroundPosition: `${mouseX.value}% ${mouseY.value}%`,
}));

function handleMouseMove(e: MouseEvent) {
  if (!props.allowZoomingEffect) return;

  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();

  const x = e.clientX - rect.left; // horizontal mouse position inside image
  const y = e.clientY - rect.top; // vertical mouse position inside image

  mouseX.value = (x / rect.width) * 100;
  mouseY.value = (y / rect.height) * 100;

  lensX.value = Math.max(0, Math.min(x - lensSize / 2, rect.width - lensSize));
  lensY.value = Math.max(0, Math.min(y - lensSize / 2, rect.height - lensSize));

  showLens.value = true;
}

function handleMouseLeave() {
  showLens.value = false;
}

function selectImage(src: string, index: number) {
  selectedImage.value = src;
  selectedIndex.value = index;
  showLens.value = false;
}

function navigateImage(direction: -1 | 1) {
  const next =
    (selectedIndex.value + direction + props.images.length) %
    props.images.length;

  selectImage(props.images[next].src, next);
}
</script>
