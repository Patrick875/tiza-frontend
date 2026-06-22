<template>
  <div class="min-h-screen flex flex-col">
    <div class="flex-1 bg-linear-270 from-[#F5FAF8] to-[#FFFFFF]">
      <div class="min-h-screen max-w-[90%] mx-auto p-6">
        <div class="flex flex-col lg:flex-row  gap-3 h-full">
          <div class="w-[60%] hidden h-full lg:flex flex-col gap-4 justify-center">
            <div class="w-[80%] flex flex-col gap-3">
              <p class="text-emerald-800 text-4xl font-bold">Tiza</p>
              <p class="text-xl w-[80%]">
                The community marketplace where everything is shared.
              </p>
            </div>
            <div class="w-[90%] h-[50vh] relative">
              <img
                :src="LoginSideImage"
                alt="hero-image"
                class="rounded-lg w-full h-full object-cover"
              />
              <div
                class="absolute bottom-8 h-fit ml-4 w-[60%] bg-white p-[16px] rounded-lg"
              >
                <p class="text-[#171D1C]">
                  "Renting out my camera gear paid for my last vacation. LendIt
                  makes it secure and easy."
                </p>
                <p class="text-emerald-800 font-semibold mt-2">
                  -Sarah, Verified Owner
                </p>
              </div>
            </div>
            <div class="py-4 flex flex-col justify-end">
              <div class="flex gap-[16px] items-center">
                <div class="w-[20%] grid grid-cols-10 relative">
                  <div
                    class="flex justify-center items-center col-start-1 col-span-4 row-start-1 h-14 z-10 rounded-full overflow-clip"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
                      class="h-20 w-full object-cover object-center"
                    />
                  </div>
                  <div
                    class="flex justify-center items-center col-start-4 col-span-4 row-start-1 h-14 z-20 rounded-full overflow-clip"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
                      class="h-20 w-full object-cover object-center"
                    />
                  </div>
                  <div
                    class="flex justify-center items-center col-start-7 col-span-4 row-start-1 h-14 z-30 rounded-full overflow-clip"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
                      class="h-20 w-full object-cover object-center"
                    />
                  </div>
                </div>
                <div class="">
                  <p class="font-semibold text-[#171D1C] text-lg">
                    Join 15,000+ neighbors
                  </p>
                  <p class="text-[#6D7A77] leading-2 my-1">
                    Sharing tools, gear, and more.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="lg:hidden py-4 flex justify-center items-center">
           <p class="text-emerald-800 text-2xl font-bold">Tiza</p>
          </div>
          <RouterView />
        </div>
        </div>
    </div>
    <footer class="min-h-[5vh] border-t border-primary-900/20 flex flex-col justify-center w-full py-16">
      <div class="w-[80%] mx-auto flex flex-col md:flex-row gap-4 md:gap-0 justify-between "">
        <div class="md:w-1/4  flex flex-col gap-4">
          <Logo />
          <p>
            &copy; {{ new Date().getFullYear() }} Tiza Marketplace. Built for
            the community
          </p>
        </div>
        <div class="flex-1 flex flex-col md:flex-row justify-end gap-2  md:items-center">
          <a href="">How it works</a>
          <a href="">Insurance & Safety</a>
          <a href="">Support center</a>
          <a href="">Terms of service</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import Logo from "../Logo.vue";
import LoginSideImage from "@/assets/images/login-side.jpg";
</script>

<style lang="scss" scoped></style>
