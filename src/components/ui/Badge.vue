<template>
  <span :class="cn(props.class, baseClasses, variantClasses[variant])">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { cn } from "@/utils/";

type Variant = "default" | "secondary" | "destructive" | "outline";

type Props = {
  class?: string;
  variant?: Variant;
};

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
});

const baseClasses =
  "inline-flex shadow-xs items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

const variantClasses: Record<Variant, string> = {
  default: "border-transparent text-black  bg-white font-normal",
  secondary: "border-transparent bg-secondary text-white hover:bg-secondary/80",
  destructive: "border-transparent bg-red-500 text-white hover:bg-red-500/80",
  outline: "text-foreground border-current",
};
</script>
