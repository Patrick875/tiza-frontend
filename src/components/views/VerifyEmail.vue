<template>
  <section
    class="min-h-screen flex items-center justify-center bg-slate-50 px-4"
  >
    <div class="w-full p-8 text-center">
      <div class="flex justify-center mb-6">
        <svg
          class="mail-svg"
          :class="status"
          width="180"
          height="180"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            class="mail-path"
            d="M40 65 H160 V135 H40 Z"
            :stroke="strokeColor"
            stroke-width="8"
            stroke-linejoin="round"
          />

          <path
            class="mail-path delay"
            d="M40 65 L100 110 L160 65"
            :stroke="strokeColor"
            stroke-width="8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <path
            class="mail-path delay-2"
            d="M40 135 L85 98"
            :stroke="strokeColor"
            stroke-width="8"
            stroke-linecap="round"
          />

          <path
            class="mail-path delay-2"
            d="M160 135 L115 98"
            :stroke="strokeColor"
            stroke-width="8"
            stroke-linecap="round"
          />
        </svg>
      </div>

      <h1 class="text-2xl font-bold text-slate-900 mb-2">Email Verification</h1>

      <p
        class="text-sm"
        :class="{
          'text-slate-500': status === 'verifying',
          'text-green-600': status === 'success',
          'text-red-600': status === 'error',
        }"
      >
        {{ message }}
      </p>

      <button
        v-if="status === 'error'"
        class="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-white text-sm font-medium"
        @click="router.push({ name: 'login' })"
      >
        Back to login
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useVerifyEmail } from "@/services/authService";
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const status = ref<"verifying" | "success" | "error">("verifying");
const message = ref("Verifying your email...");

const strokeColor = computed(() => {
  if (status.value === "success") return "#16a34a";
  if (status.value === "error") return "#dc2626";
  return "#00867b";
});
const { mutate } = useVerifyEmail();
onMounted(async () => {
  const token = route.query.token;

  if (!token || typeof token !== "string") {
    status.value = "error";
    message.value = "Invalid or missing verification token.";
    return;
  }
  console.log("token", token);
  mutate(
    { token },
    {
      onSuccess: (res) => {
        status.value = "success";
        message.value =
          res?.data?.message || "Email verified successfully. Redirecting...";
        setTimeout(() => {
          router.push({ name: "login" });
        }, 2500);
      },
      onError: (err) => {
        status.value = "error";
        message.value =
          err?.response?.data?.message ||
          "Verification failed. The link may be expired or invalid.";
      },
    },
  );
});
</script>

<style scoped>
.mail-path {
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: draw 1.4s ease forwards;
}

.delay {
  animation-delay: 0.4s;
}

.delay-2 {
  animation-delay: 0.8s;
}

.mail-svg.verifying .mail-path {
  animation:
    draw 1.4s ease forwards,
    pulse 1.5s ease-in-out infinite;
}

.mail-svg.success {
  filter: drop-shadow(0 0 12px rgba(22, 163, 74, 0.25));
}

.mail-svg.error {
  animation: shake 0.35s ease;
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes pulse {
  50% {
    opacity: 0.45;
  }
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }

  25% {
    transform: translateX(-6px);
  }

  75% {
    transform: translateX(6px);
  }
}
</style>
