<template>
  <div>
    <div class="min-h-screen w-[94%] md:w-[90%] md:p-6 relative mx-auto">
      <!-- HEADER -->
      <div>
        <p class="text-2xl font-bold mb-3">Your Rental Cart</p>

        <p class="text-base text-gray-600">
          Review your items and schedule before proceeding to secure checkout.
        </p>
      </div>

      <div
        v-if="isCartEmpty"
        class="mt-12 min-h-[60vh] py-12 bg-white rounded-2xl border border-primary/20 shadow-sm flex flex-col justify-center items-center text-center px-6"
      >
        <div
          class="w-24 h-24 rounded-full bg-primary/10 flex justify-center items-center mb-6"
        >
          <v-icon name="bi-cart-x" class="text-5xl text-primary" />
        </div>

        <p class="text-3xl font-bold mb-3">Your cart is empty</p>

        <p class="text-gray-500 leading-7 mb-8">
          You haven’t added any rental items yet. Browse listings and add
          products to your cart before proceeding to checkout.
        </p>

        <RouterLink
          to="/listings"
          class="px-8 py-4 rounded-md bg-primary text-white font-semibold shadow-sm hover:-translate-y-1 transition-all duration-300"
        >
          Browse Listings
        </RouterLink>
      </div>

      <div v-else class="mt-12 w-full flex flex-col lg:flex-row gap-6">
        <div class="space-y-6 w-full lg:w-[70%]">
          <div
            v-for="item in cartItems"
            :key="item.product.id"
            class="bg-white p-6 rounded-2xl shadow-sm border border-primary/20 flex flex-col md:flex-row gap-5"
          >
            <div
              class="h-52 md:h-40 md:w-55 rounded-xl overflow-hidden shrink-0"
            >
              <img
                :src="item.product.altImage"
                :alt="item.product.name"
                class="object-cover w-full h-full"
              />
            </div>

            <!-- DETAILS -->
            <div class="flex-1 flex flex-col justify-between">
              <div class="space-y-4">
                <!-- TITLE -->
                <div
                  class="flex flex-col md:flex-row md:justify-between md:items-center gap-3"
                >
                  <div>
                    <p class="text-xl md:text-2xl font-bold">
                      {{ item.product.name }}
                    </p>

                    <div class="flex gap-2 items-center mt-2">
                      <Badge class="capitalize">
                        {{ item.product.status }}
                      </Badge>
                    </div>
                  </div>

                  <p class="text-primary text-xl font-bold">
                    {{ item.currency }}

                    {{
                      Number(
                        item.itemPrice * item.itemQuantity +
                          item.product.securityDeposit +
                          (isEditMode
                            ? leaseForm.enableDelivery
                              ? (item.product.deliveryFee ?? 0)
                              : 0
                            : item.itemDelivery),
                      ).toLocaleString()
                    }}
                  </p>
                </div>
                <div
                  v-if="!isEditMode"
                  class="flex flex-col md:flex-row gap-3 md:gap-6 text-sm"
                >
                  <div class="flex gap-2 items-center text-gray-700">
                    <v-icon name="md-calendartoday-twotone" />

                    <span>
                      From
                      {{
                        format(new Date(item.leaseStart), "yyyy-MM-dd, HH:mm")
                      }}
                    </span>
                  </div>

                  <div class="flex gap-2 items-center text-gray-700">
                    <v-icon name="md-eventavailable-round" />

                    <span>
                      To
                      {{ format(new Date(item.leaseEnd), "yyyy-MM-dd, HH:mm") }}
                    </span>
                  </div>
                </div>
                <div v-else>
                  <div class="flex flex-col md:flex-row gap-3 md:gap-6 text-sm">
                    <div class="flex-1 space-y-2">
                      <label class="block text-sm font-semibold text-primary">
                        Start date
                      </label>

                      <input
                        :type="
                          item.product?.leaseType == 'HOUR'
                            ? 'datetime-local'
                            : 'date'
                        "
                        v-model="leaseForm.leaseStart"
                        class="w-full h-14 px-4 border border-primary outline-primary rounded-xl"
                      />
                    </div>

                    <div class="flex-1 space-y-2">
                      <label class="block text-sm font-semibold text-primary">
                        End date
                      </label>

                      <input
                        :type="
                          item?.product.leaseType == 'HOUR'
                            ? 'datetime-local'
                            : 'date'
                        "
                        v-model="leaseForm.leaseEnd"
                        class="w-full h-14 px-4 border border-primary outline-primary rounded-xl"
                      />
                    </div>
                  </div>
                  <div v-if="updatableItem?.product.deliveryFee" class="my-2">
                    <div class="my-2 flex gap-2 items-center">
                      <input
                        name="enableDelivery"
                        id="enableDelivery"
                        type="checkbox"
                        class="w-5 h-5"
                        v-model="leaseForm.enableDelivery"
                      />
                      <label for="enableDelivery" class="text-sm cursor-pointer"
                        >With Delivery</label
                      >
                    </div>
                  </div>
                  <div class="my-3 flex gap-2 items-center">
                    <button
                      @click="() => cancelItemUpdate()"
                      class="cursor-pointer rounded-md border border-black py-2 px-4"
                    >
                      Cancel
                    </button>
                    <button
                      @click="
                        () => {
                          updateItem();
                        }
                      "
                      class="cursor-pointer bg-primary text-white px-4 py-2 rounded-md"
                    >
                      Update cart
                    </button>
                  </div>
                </div>
                <div
                  class="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3"
                >
                  <div class="rounded-xl bg-gray-50 border p-3">
                    <p class="text-xs text-gray-500">Price</p>

                    <p class="font-semibold">
                      {{ item.currency }}
                      {{ item.itemPrice.toLocaleString() }}
                    </p>
                  </div>

                  <div class="rounded-xl bg-gray-50 border p-3">
                    <p class="text-xs text-gray-500">Quantity</p>

                    <p class="font-semibold">
                      {{ item.itemQuantity }}
                    </p>
                  </div>

                  <div class="rounded-xl bg-gray-50 border p-3">
                    <p class="text-xs text-gray-500">Deposit</p>

                    <p class="font-semibold">
                      RWF
                      {{ item.product.securityDeposit?.toLocaleString() }}
                    </p>
                  </div>

                  <div
                    v-if="item.product.leaseType"
                    class="rounded-xl bg-gray-50 border p-3"
                  >
                    <p class="text-xs text-gray-500">Leasing</p>
                    <p class="font-semibold">
                      {{ item.product.leaseType }}
                    </p>
                  </div>
                  <div
                    v-if="item.product.deliveryFee && item.itemDelivery !== 0"
                    class="rounded-xl bg-gray-50 border p-3"
                  >
                    <p class="text-xs text-gray-500">Delivery fee</p>

                    <p class="font-semibold">
                      {{ item.product.deliveryFee }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- ACTIONS -->
              <div
                class="flex gap-3 items-center pt-5 mt-5 border-t border-primary/10"
              >
                <button
                  v-if="!isEditMode"
                  @click="() => onUpdateItem(item)"
                  class="px-4 py-3 cursor-pointer flex gap-2 items-center text-primary hover:bg-primary/5 rounded-xl transition-all"
                >
                  <v-icon name="md-editcalendar" />

                  Update details
                </button>

                <button
                  @click="() => removeCartItem(item)"
                  class="px-4 py-3 cursor-pointer flex gap-2 items-center text-red-600 hover:bg-red-600/5 rounded-xl transition-all"
                >
                  <v-icon name="md-deleteoutline-sharp" />

                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="w-full lg:flex-1 space-y-6">
          <div
            class="p-6 rounded-2xl shadow-sm border border-primary/20 bg-white space-y-6 sticky top-6"
          >
            <div>
              <p class="text-2xl font-semibold">Rental Summary</p>

              <p class="text-sm text-gray-500 mt-1">
                Review your total before secure checkout.
              </p>
            </div>

            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <span class="text-gray-600"> Items </span>

                <span class="font-semibold">
                  {{ cartItems.length }}
                </span>
              </div>

              <div class="flex justify-between items-center">
                <span class="text-gray-600"> Subtotal </span>

                <span class="font-semibold">
                  RWF
                  {{ subTotal.toLocaleString() }}
                </span>
              </div>

              <div class="flex justify-between items-center">
                <span class="text-gray-600"> Security Deposit </span>

                <span class="font-semibold">
                  RWF
                  {{ totalSecurityDeposit.toLocaleString() }}
                </span>
              </div>
            </div>

            <hr class="bg-primary/20" />

            <div class="flex justify-between items-center">
              <div>
                <p class="text-xl font-bold">Total</p>

                <p class="text-xs text-gray-500">
                  Includes refundable deposits
                </p>
              </div>

              <span class="text-2xl font-bold text-primary">
                RWF
                {{ totalPayable.toLocaleString() }}
              </span>
            </div>

            <div class="bg-primary/5 p-4 rounded-xl">
              <div class="flex gap-3 items-start">
                <v-icon
                  name="hi-information-circle"
                  class="text-primary text-lg mt-0.5"
                />

                <div class="space-y-2">
                  <p class="font-semibold">Security Deposit</p>

                  <p class="text-gray-500 text-sm leading-6">
                    Fully refundable upon safe return of all items in original
                    condition.
                  </p>
                </div>
              </div>
            </div>

            <button
              :disabled="isCartEmpty"
              @click="goToCheckout"
              class="rounded-lg w-full shadow-md py-4 transition-all duration-300 font-semibold text-lg"
              :class="
                isCartEmpty
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#78350f] text-white hover:-translate-y-1 cursor-pointer'
              "
            >
              Proceed to checkout
            </button>

            <div class="flex gap-2 justify-center items-center">
              <v-icon name="bi-shield-check" class="text-lg text-primary/60" />

              <p class="text-gray-500 text-sm">Secure Payment</p>
            </div>
          </div>

          <div class="p-6 bg-white rounded-2xl border border-primary/10">
            <div class="flex gap-4">
              <div
                class="h-16 w-16 rounded-full bg-primary/10 flex justify-center items-center shrink-0"
              >
                <v-icon name="bi-shield-check" class="h-8 w-8 text-primary" />
              </div>

              <div class="space-y-2">
                <p class="text-xl font-semibold">Tiza Guarantee</p>

                <p class="text-gray-500 text-sm leading-6">
                  Protected by our rental protection policy covering eligible
                  damages and secure transactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from "@/store/cartStore";
import { differenceInDays, differenceInHours, format } from "date-fns";
import { computed, ref, watch } from "vue";
import Badge from "../ui/Badge.vue";
import type { LocalCartItem } from "@/types";
import { formatLeaseInputValue } from "@/utils/helpers";
import { useRouter } from "vue-router";
import { useCheckoutStore } from "@/store/checkoutStore";

const router = useRouter();

const cartStore = useCartStore();
const checkoutStore = useCheckoutStore();

const leaseForm = ref({
  leaseStart: "",
  leaseEnd: "",
  enableDelivery: false,
});
const isEditMode = ref(false);
const updatableItem = ref<LocalCartItem | null>(null);
const onUpdateItem = (item: LocalCartItem) => {
  isEditMode.value = true;
  updatableItem.value = item;
  leaseForm.value.leaseStart = formatLeaseInputValue(
    item.leaseStart,
    item.product,
  );
  leaseForm.value.leaseEnd = formatLeaseInputValue(item.leaseEnd, item.product);
  leaseForm.value.enableDelivery =
    item.product.deliveryFee && item.itemDelivery !== 0 ? true : false;
};
const cancelItemUpdate = () => {
  updatableItem.value = null;
  isEditMode.value = false;
};

const leasingPeriod = ref(0);
watch(
  [leaseForm, updatableItem],
  ([form, item]) => {
    if (form?.leaseEnd && form.leaseStart) {
      const start = new Date(form?.leaseStart);
      const end = new Date(form?.leaseEnd);
      const isHourLease = item?.product.leaseType === "HOUR";

      const period = isHourLease
        ? differenceInHours(end, start)
        : differenceInDays(end, start);
      leasingPeriod.value = period < 0 ? 0 : period;
    }
  },
  { deep: true },
);

const updateItem = () => {
  if (updatableItem.value) {
    const item = {
      ...updatableItem.value,
      itemQuantity: leasingPeriod.value,
      leaseStart: leaseForm.value.leaseStart,
      leaseEnd: leaseForm.value.leaseEnd,
      itemDelivery:
        leaseForm.value.enableDelivery &&
        updatableItem.value.product.deliveryFee
          ? updatableItem.value.product.deliveryFee
          : 0,
    };
    console.log("item", item);
    cartStore.addToCart(item, {
      onSuccess: () => {
        updatableItem.value = null;
        isEditMode.value = false;
      },
    });
  }
};

const cartItems = computed(() => cartStore.getCartItems);
const cartCount = computed(() => cartStore.cartCount);

const isCartEmpty = computed(() => cartCount.value === 0);

const subTotal = computed(() => {
  return cartItems.value.reduce((acc, curr) => {
    const isEditingThisItem =
      isEditMode.value && updatableItem.value?.product.id === curr.product.id;

    const delivery = isEditingThisItem
      ? leaseForm.value.enableDelivery
        ? (curr.product.deliveryFee ?? 0)
        : 0
      : (curr.itemDelivery ?? 0);

    return acc + curr.itemQuantity * curr.itemPrice + delivery;
  }, 0);
});

const totalSecurityDeposit = computed(() => {
  return cartItems.value.reduce(
    (acc, curr) => acc + (curr.product.securityDeposit || 0),
    0,
  );
});

const totalPayable = computed(
  () => subTotal.value + totalSecurityDeposit.value,
);

const removeCartItem = (item: LocalCartItem) => {
  cartStore.removeFromCart(item);
};

const goToCheckout = () => {
  checkoutStore.setCheckoutItems(cartItems.value);
  router.push("/checkout");
};
</script>

<style scoped></style>
