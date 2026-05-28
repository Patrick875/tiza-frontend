<template>
  <div
    v-if="product"
    class="w-full md:w-[40%] rounded-2xl border border-primary/20 bg-white p-5 space-y-4 shadow-xl transition-all duration-300"
  >
    <div
      class="rounded-2xl bg-primary/5 border border-primary/20 p-5 space-y-2"
    >
      <div class="flex items-center justify-between">
        <div class="flex gap-2 items-center">
          <Badge
            v-if="product?.isFeatured"
            class="bg-orange-100 text-orange-700"
          >
            Featured
          </Badge>

          <Badge
            v-if="product?.status"
            class="bg-emerald-100 text-emerald-700 capitalize"
          >
            {{ product.status }}
          </Badge>
        </div>

        <div class="flex gap-1 items-center text-orange-900">
          <Star :size="16" class="fill-current" />
          <span class="font-semibold">{{ product?.rating }}</span>

          <span class="text-sm text-gray-500">
            ({{ product?.reviewCount }})
          </span>
        </div>
      </div>

      <div>
        <p class="text-xl md:text-2xl font-semibold leading-tight">
          {{ product?.name }}
        </p>

        <p class="text-sm text-gray-500 mt-1">
          {{ product?.category }} · {{ product?.location }}
        </p>
      </div>

      <div class="pt-2">
        <p class="text-sm text-gray-500">Price</p>

        <div class="flex items-end gap-2">
          <p class="text-3xl font-bold text-primary">
            {{ product?.currency }}
            {{ product?.price?.toLocaleString() }}
          </p>

          <p class="text-gray-500 mb-1">
            / {{ product?.leasingType?.toLowerCase() }}
          </p>
        </div>
      </div>
    </div>

    <!-- COLLAPSIBLE DETAILS -->
    <div ref="bookingDetailsRef" class="space-y-4 overflow-hidden">
      <!-- LESSOR -->
      <div
        v-if="product?.lessor"
        class="p-4 border rounded-2xl flex gap-3 items-center bg-gray-50"
      >
        <div
          class="w-16 h-16 rounded-full overflow-hidden bg-gray-200 shrink-0"
        >
          <img
            v-if="product.lessor.avatar"
            :src="product.lessor.avatar"
            alt=""
            class="w-full h-full object-cover"
          />

          <div
            v-else
            class="w-full h-full flex items-center justify-center font-semibold"
          >
            {{ product.lessor.name?.slice(0, 2) }}
          </div>
        </div>

        <div class="flex-1 space-y-2">
          <div class="flex justify-between items-center gap-2">
            <p class="font-semibold">
              {{ product.lessor.name }}
            </p>

            <p class="text-xs text-gray-500">
              Since
              {{ new Date(product.lessor.memberSince).getFullYear() }}
            </p>
          </div>

          <div class="flex gap-3 items-center text-sm">
            <div class="flex gap-1 items-center text-orange-900">
              <Star :size="13" class="fill-current" />
              <span>{{ product.lessor.rating }}</span>
            </div>

            <span class="text-gray-300">•</span>

            <span class="text-gray-600">
              {{ product.lessor.totalListings }} listings
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="rounded-md bg-white border p-2">
              <p class="text-[11px] text-gray-500">Response rate</p>

              <p class="font-semibold text-sm">
                {{ product.lessor.responseRate }}%
              </p>
            </div>

            <div class="rounded-md bg-white border p-2">
              <p class="text-[11px] text-gray-500">Response time</p>

              <p class="font-semibold text-sm capitalize">
                {{ product.lessor.responseTime }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- QUICK INFO -->
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-md border p-3 bg-gray-50">
          <p class="text-xs text-gray-500">Condition</p>

          <p class="font-semibold capitalize">
            {{ product?.condition }}
          </p>
        </div>

        <div class="rounded-md border p-3 bg-gray-50">
          <p class="text-xs text-gray-500">Minimum rental</p>

          <p class="font-semibold">
            {{ product?.minimumRentalPeriod }}
            {{ product?.leasingType?.toLowerCase() }}
          </p>
        </div>

        <div class="rounded-md border p-3 bg-gray-50">
          <p class="text-xs text-gray-500">Delivery</p>

          <p class="font-semibold">
            {{ product?.deliveryAvailable ? "Available" : "Unavailable" }}
          </p>
        </div>

        <div class="rounded-md border p-3 bg-gray-50">
          <p class="text-xs text-gray-500">Distance</p>

          <p class="font-semibold">{{ product?.distanceTo }} km</p>
        </div>
      </div>

      <div
        v-if="product?.includedItems?.length"
        class="rounded-2xl border p-4 space-y-3"
      >
        <div class="flex justify-between items-center">
          <p class="font-semibold">Included items</p>

          <p class="text-sm text-gray-500">
            {{ product?.includedItems?.length }}
          </p>
        </div>

        <div class="space-y-2">
          <div
            v-for="item in product.includedItems"
            :key="item.name"
            class="flex justify-between items-start gap-3 text-sm"
          >
            <div>
              <p class="font-medium">
                {{ item.name }}
              </p>

              <p v-if="item.note" class="text-gray-500 text-xs">
                {{ item.note }}
              </p>
            </div>

            <div
              class="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
            >
              {{ item.quantity }}x
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border bg-emerald-50 border-emerald-100 p-4">
        <div class="flex gap-2 items-center">
          <v-icon name="bi-shield-check" class="text-lg text-emerald-600" />

          <p class="font-semibold text-emerald-700">Protected rental</p>
        </div>

        <p class="text-sm text-gray-600 mt-2 leading-6">
          Secure payments, identity verification, and refundable deposit
          protection included.
        </p>
      </div>
    </div>
    <div
      v-if="existingCartItem && isSameDatesAsInCart"
      class="rounded-md my-2 border bg-sky-800 text-white p-3"
    >
      Item already added to cart. Go to cart to checkout or Update the dates.
    </div>
    <div class="space-y-3">
      <label class="text-lg font-semibold"> Select rental dates </label>

      <div class="flex flex-col md:flex-row gap-2 md:items-center">
        <div class="flex-1 space-y-2">
          <label class="block text-sm font-semibold text-primary">
            Start date
          </label>

          <input
            :type="product?.leasingType == 'HOUR' ? 'datetime-local' : 'date'"
            v-model="leaseForm.start"
            class="w-full h-14 px-4 border border-primary outline-primary rounded-xl"
          />
        </div>

        <div class="flex-1 space-y-2">
          <label class="block text-sm font-semibold text-primary">
            End date
          </label>

          <input
            :type="product?.leasingType == 'HOUR' ? 'datetime-local' : 'date'"
            v-model="leaseForm.end"
            class="w-full h-14 px-4 border border-primary outline-primary rounded-xl"
          />
        </div>
      </div>
    </div>
    <div class="my-2 flex gap-2 items-center">
      <input
        name="enableDelivery"
        :id="enableDeliveryId"
        type="checkbox"
        class="w-5 h-5"
        v-model="leaseForm.enableDelivery"
      />
      <label :for="enableDeliveryId" class="text-sm cursor-pointer"
        >With Delivery</label
      >
    </div>

    <div
      class="rounded-xl text-center py-3 bg-green-900/10 text-gray-600 shadow-sm italic"
    >
      Duration {{ leasingPeriod }} {{ product?.leasingType?.toLowerCase()
      }}{{ leasingPeriod > 1 ? "s" : "" }}
    </div>

    <div class="border-primary border-t border-dashed pt-4 pb-2 space-y-3">
      <div class="flex justify-between items-start gap-4 text-base">
        <p>Rental total</p>

        <p class="font-medium">
          {{ product?.currency }}
          {{ totalPrice.toLocaleString() }}
        </p>
      </div>

      <div
        v-if="product?.deliveryAvailable"
        class="flex justify-between items-center text-base"
      >
        <p>Delivery fee</p>

        <p>
          {{ product.currency }}
          {{ product?.deliveryFee?.toLocaleString() }}
        </p>
      </div>

      <div
        v-if="product?.securityDeposit"
        class="flex justify-between items-center text-base"
      >
        <p>Security deposit</p>

        <p>
          {{ product.currency }}
          {{ product?.securityDeposit.toLocaleString() }}
        </p>
      </div>
    </div>
    <div class="flex justify-between items-center border-t pt-4">
      <div>
        <p class="text-sm text-gray-500">Final total</p>

        <p class="text-xs text-gray-400">Includes refundable deposit</p>
      </div>

      <p class="text-primary text-xl md:text-2xl font-bold">
        {{ product?.currency }}
        {{ totalPayable.toLocaleString() }}
      </p>
    </div>
    <div class="space-y-3 pt-2">
      <button
        :disabled="leaseForm.start == '' || leaseForm.end == ''"
        class="py-4 w-full rounded-2xl text-base md:text-lg font-semibold hover:opacity-90 transition-all"
        :class="[
          existingCartItem ? 'bg-black text-white' : 'bg-primary text-white',
        ]"
        @click="() => addOrGoToCart(product as ProductItem)"
      >
        {{
          existingCartItem && isSameDatesAsInCart ? "Go to Cart" : "Add to Cart"
        }}
      </button>
      <button
        :disabled="leasingPeriod == 0"
        class="py-4 w-full rounded-2xl bg-secondary disabled:bg-amber-400/10 disabled:text-gray-300 text-base md:text-lg font-semibold hover:opacity-90 transition-all"
        @click="() => goToCheckout()"
      >
        Proceed to checkout
      </button>

      <button
        @click="openChartModel = true"
        class="w-full py-2 rounded-md flex justify-center items-center gap-2 text-primary border border-primary text-base md:text-lg font-semibold hover:bg-primary/5 transition-all"
      >
        <MessageSquare :size="18" />
        Contact Lessor
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductItem } from "@/types";
import { differenceInDays, differenceInHours } from "date-fns";
import { computed, onMounted, onUnmounted, ref, toRefs, watch } from "vue";
import { animate } from "animejs";
import Badge from "./ui/Badge.vue";
import { useCartStore } from "@/store/cartStore";
import { MessageSquare } from "@lucide/vue";
import { useRouter } from "vue-router";
import { formatLeaseInputValue } from "@/utils/helpers";

const router = useRouter();
const cartStore = useCartStore();
const MD_BREAKPOINT = 768;
const openChartModel = ref(false);

const props = defineProps<{ product?: ProductItem }>();
const { product } = toRefs(props);

const enableDeliveryId = computed(() => `enableDelivery-${product.value?.id}`);

const leaseForm = ref({
  start: "",
  end: "",
  enableDelivery: false,
});
const leasingPeriod = ref(0);
const isSameDatesAsInCart = ref(false);

watch(
  () => [leaseForm.value],
  () => {
    const start = new Date(leaseForm.value.start);
    const end = new Date(leaseForm.value.end);
    const isHourLease = product?.value?.leasingType === "HOUR";

    const period = isHourLease
      ? differenceInHours(end, start)
      : differenceInDays(end, start);
    leasingPeriod.value = period < 0 ? 0 : period;
  },
  { deep: true },
);

const totalPrice = computed(
  () => (product?.value?.price || 0) * leasingPeriod.value,
);
const totalPayable = computed(
  () =>
    (product?.value?.price || 0) * leasingPeriod.value +
    (product?.value?.securityDeposit || 0) +
    (leaseForm.value.enableDelivery && product.value?.deliveryFee
      ? product.value.deliveryFee
      : 0),
);

const addOrGoToCart = (product: ProductItem) => {
  if (existingCartItem.value && isSameDatesAsInCart.value) {
    router.push("/cart");
  } else {
    cartStore.addToCart({
      product: {
        id: product.id,
        name: product.name,
        altImage: product.altImage,
        leaseType: product.leasingType,
        status: product.status,
        securityDeposit: product?.securityDeposit || (0 as number),
        deliveryFee: product.deliveryFee ? product.deliveryFee : undefined,
      },
      currency: product.currency || "RWF",
      itemPrice: product.price,
      itemQuantity: leasingPeriod.value,
      itemCurrency: product.currency,
      leaseStart: leaseForm.value.start,
      leaseEnd: leaseForm.value.end,
      itemDelivery:
        leaseForm.value.enableDelivery && product.deliveryFee
          ? product.deliveryFee
          : 0,
    });
  }
};

const cartItems = computed(() => cartStore.getCartItems);

const existingCartItem = computed(() => {
  if (!product.value?.id) return null;
  return cartItems.value.find((item) => item.product.id === product?.value?.id);
});

watch(
  [leaseForm, existingCartItem],
  ([form, item]) => {
    if (!item || !item) {
      return;
    }

    const isSame =
      form.start == formatLeaseInputValue(item.leaseStart, item.product) &&
      form.end == formatLeaseInputValue(item.leaseEnd, item.product);

    isSameDatesAsInCart.value = isSame;
  },
  { deep: true },
);

watch(
  existingCartItem,
  (item) => {
    if (!item) {
      return;
    }

    if (item.product.leaseType == "HOUR") {
      leaseForm.value.start = formatLeaseInputValue(
        item.leaseStart,
        item.product,
      );

      leaseForm.value.end = formatLeaseInputValue(item.leaseEnd, item.product);
    } else {
      leaseForm.value.start = formatLeaseInputValue(
        item.leaseStart,
        item.product,
      );
      leaseForm.value.end = formatLeaseInputValue(item.leaseEnd, item.product);
    }
  },
  { immediate: true },
);

const goToCheckout = () => {
  router.push("/checkout");
};

const isCompactBookingCard = ref(false);
const bookingDetailsRef = ref<HTMLElement | null>(null);

function animateCompactDetails(value: boolean) {
  const el = bookingDetailsRef.value;
  if (!el) return;

  el.style.overflow = "hidden";

  if (!value) {
    el.style.height = "0px";
  } else {
    el.style.height = `${el.scrollHeight}px`;
  }

  animate(el, {
    opacity: value ? 0 : 1,
    height: value ? "0px" : `${el.scrollHeight}px`,
    translateY: value ? "-10px" : "0px",
    duration: 300,
    ease: "outQuad",
    onComplete: () => {
      if (!value) {
        el.style.height = "auto";
      }
    },
  });
}

function setCompactBookingCard(value: boolean) {
  if (isCompactBookingCard.value === value) return;

  isCompactBookingCard.value = value;
  animateCompactDetails(value);
}
function handleWindowScroll() {
  const isDesktop = window.innerWidth > MD_BREAKPOINT;
  if (!isDesktop) {
    setCompactBookingCard(false);
    return;
  }
  setCompactBookingCard(window.scrollY > 220);
}

onMounted(() => {
  window.addEventListener("scroll", handleWindowScroll, { passive: true });
  handleWindowScroll();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleWindowScroll);
});
</script>

<style scoped></style>
