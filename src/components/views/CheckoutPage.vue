<template>
  <div class="min-h-screen w-[94%] md:w-[90%] md:p-6 relative mx-auto">
    <div>
      <p class="text-2xl font-bold mb-3">Secure Checkout</p>
      <p class="text-base text-gray-600">
        Review your rental details and complete your booking.
      </p>
    </div>
    <div class="mt-12 w-full flex gap-6">
      <div class="space-y-6 w-[70%]">
        <div class="bg-white p-6 rounded-xl shadow-md border border-primary">
          <div class="flex gap-2 items-center">
            <v-icon
              name="la-box-open-solid"
              class="h-8 w-8 text-primary font-bold"
            />
            <p class="text-xl">Order Review</p>
          </div>
          <div class="mt-4 flex flex-col gap-4">
            <div
              v-for="item in checkoutItems"
              :key="item.product.id"
              class="p-4 rounded-md flex gap-4 items-center bg-[#F0F5F2]"
            >
              <div
                class="h-52 md:h-32 md:w-32 rounded-md overflow-hidden shrink-0"
              >
                <img
                  :src="item.product.altImage"
                  :alt="item.product.name"
                  class="object-cover w-full h-full"
                />
              </div>
              <div class="flex-1 space-y-3">
                <div class="w-full flex justify-between items-start">
                  <div class="space-y-2">
                    <p class="text-xl text-[#171D1C]">
                      {{ item.product.name }}
                    </p>
                    <p class="text-[#6D7A77] text-sm font-light">
                      owner:Digital-media-group
                    </p>
                  </div>
                  <Badge class="capitalize text-[#00685F]! bg-[#00685F]/10!">
                    {{ item.product.status }}
                  </Badge>
                </div>
                <div class="flex gap-2 items-center">
                  <div class="flex gap-2 items-center text-[#6D7A77]">
                    <span>
                      <v-icon name="md-calendartoday-twotone" />
                    </span>
                    <span class="text-[#171D1C] font-light">
                      {{ format(item.leaseStart, "MMM dd") }} -
                      {{ format(item.leaseEnd, "MMM dd") }} ({{
                        item.itemQuantity
                      }}
                      {{
                        `${item.product.leaseType.toLocaleLowerCase()}${item.itemQuantity > 1 ? "s" : ""} `
                      }})
                    </span>
                  </div>
                  <div class="flex gap-2 items-center">
                    <span>
                      <v-icon name="co-location-pin" />
                    </span>
                    <span class="text-[#171D1C] font-light">
                      Kigali, Kagugu
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="flex-1 p-6 rounded-xl shadow-md border border-primary bg-white"
      >
        <p class="text-xl text-[#171D1C] font-semibold text-headline-h3">
          Order Summary
        </p>

        <div class="my-4 space-y-4 bg-[#BCC9C6]/5 text-body-md font-light">
          <div class="w-full flex justify-between items-center">
            <p>Total Rental Fee</p>
            <p>RWF {{ totalRentalFee.toLocaleString() }}</p>
          </div>
          <div class="w-full flex justify-between items-center">
            <p>Total Security</p>
            <p>RWF {{ totalSecurityDeposit.toLocaleString() }}</p>
          </div>
          <div class="w-full flex justify-between items-center">
            <p>Total Delivery Fee</p>
            <p>RWF {{ totalDelivery.toLocaleString() }}</p>
          </div>
        </div>
        <div class="py-5 text-xl flex justify-between items-center">
          <p class="text-[#171D1C] text-headline-h2">Total</p>
          <p class="text-[#00685F] text-headline-h2 font-bold">
            RWF {{ totalPayable.toLocaleString() }}
          </p>
        </div>
        <button
          class="bg-[#855300] hover:bg-[#472C00] cursor-pointer group w-full text-white p-4 rounded-lg shadow flex justify-center items-center gap-2"
        >
          <span class="text-body-md">Confirm & Pay</span>
          <span>
            <arrow-right
              class="group-hover:translate-x-1.5 duration-300 transition-all"
            />
          </span>
        </button>
        <div class="mt-[24px] flex justify-center items-center">
          <span title="Visa Card" class="cursor-pointer">
            <credit-card class="h-10 w-18 hover:text-sky-800" />
          </span>
          <div title="MTN Mobile Money" class="w-18 h-10 cursor-pointer">
            <img
              :src="mtnMobileMoney"
              class="h-full w-full object-contain grayscale hover:grayscale-0 transition duration-400 ease-in-out hover:saturate-150 hover:brightness-110"
            />
          </div>
          <div title="Airtel money" class="w-18 h-10 cursor-pointer">
            <img
              :src="airtelMobileMoney"
              class="h-full w-full object-contain grayscale hover:grayscale-0 transition duration-400 ease-in-out hover:saturate-150 hover:brightness-110"
            />
          </div>
        </div>
        <div class="text-center my-2.5 text-[#6D7A77] text-caption space-y-1">
          <p>Payments are encrypted and secure.</p>
          <p>By clicking 'Confirm & Pay', you agree to our Terms of Service.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCheckoutStore } from "@/store/checkoutStore";
import { computed } from "vue";
import Badge from "../ui/Badge.vue";
import { format } from "date-fns";
import { ArrowRight, CreditCard } from "@lucide/vue";
import mtnMobileMoney from "@/assets/images/mobile-money.png";
import airtelMobileMoney from "@/assets/images/airtel-mobile-money.png";

const checkoutStore = useCheckoutStore();
const checkoutItems = computed(() => checkoutStore.items);

const totalRentalFee = computed(() =>
  checkoutItems.value?.reduce(
    (acc, curr) => acc + curr.itemPrice * curr.itemQuantity,
    0,
  ),
);
const totalDelivery = computed(() =>
  checkoutItems.value?.reduce((acc, curr) => acc + curr.itemDelivery, 0),
);
const totalSecurityDeposit = computed(() =>
  checkoutItems.value?.reduce(
    (acc, curr) => acc + curr.product.securityDeposit,
    0,
  ),
);
const totalPayable = computed(
  () => totalDelivery.value + totalDelivery.value + totalRentalFee.value,
);
// const checkoutCount = computed(() => checkoutStore.checkoutCount);
</script>

<style scoped></style>
