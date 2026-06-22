import { createApp } from "vue";
import "./style.css";
import "@fontsource-variable/manrope";
import App from "./App.vue";
import { router } from "./router";
import { queryClient } from "@/lib/queryClient";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { VueQueryDevtools } from "@tanstack/vue-query-devtools";
import { OhVueIcon, addIcons } from "oh-vue-icons";
import {
  HiStar,
  HiSolidStar,
  BiShieldCheck,
  MdSecurity,
  LaBoxOpenSolid,
  MdEditcalendar,
  MdCalendartodayTwotone,
  MdDeleteoutlineSharp,
  HiInformationCircle,
  CoLocationPin,
  FcGoogle,
  FaAppleAlt,
  FaTwitter,
  MdLockoutline,
  MdEmailTwotone,
  OiShieldCheck,
  MdPhoneTwotone,
  OiEye,
  OiEyeClosed,
  RiLoader5Fill,
} from "oh-vue-icons/icons";
import { createPinia } from "pinia";

// import PrimeVue from "primevue/config";
// import Aura from "@primeuix/themes/aura";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

app.use(VueQueryPlugin, {
  queryClient,
});

addIcons(
  HiStar,
  HiSolidStar,
  BiShieldCheck,
  MdSecurity,
  LaBoxOpenSolid,
  MdEditcalendar,
  MdCalendartodayTwotone,
  MdDeleteoutlineSharp,
  HiInformationCircle,
  CoLocationPin,
  FcGoogle,
  FaAppleAlt,
  FaTwitter,
  MdLockoutline,
  MdEmailTwotone,
  OiShieldCheck,
  MdPhoneTwotone,
  OiEye,
  OiEyeClosed,
  RiLoader5Fill,
);

app.component("v-icon", OhVueIcon);

app.component("VueQueryDevtools", VueQueryDevtools);

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    return worker.start({
      onUnhandledRequest: "bypass",
    });
  }
}

// createApp(App).use(router).mount("#app");
enableMocking().then(() => {
  app.mount("#app");
});
