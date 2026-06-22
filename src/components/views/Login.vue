<template>
  <div class="flex-1 flex flex-col justify-center">
    <Card class="p-6">
      <div>
        <p class="text-3xl font-semibold text-[#171D1C]">
          Log into your account
        </p>
        <p class="mt-1 text-[#6D7A77] font-light">
          Start earning and saving within your community today.
        </p>
      </div>

      <form @submit.prevent="login" class="flex flex-col gap-4">
        <div class="space-y-4">
          <Label>Email</Label>
          <div
            class="w-full p-2 dark:bg-input/30 border-input border shadow-xs h-10.5 rounded-md flex gap-1 items-center"
          >
            <v-icon
              name="md-email-twotone"
              :size="24"
              class="text-gray-400 h-4"
            />
            <Input
              v-model="formValues.email"
              class="w-full bg-transparent p-0! placeholder:text-gray-400 placeholder:text-xs shadow-none! border-none focus:ring-0! focus:outline-none! focus:border-none! h-full focus:rounded-none! focus:visible:ring-0 focus-visible:border-none focus-visible:outline-none"
              type="email"
              placeholder="name@email.com"
            />
          </div>
        </div>
        <div class="space-y-4">
          <Label>Password</Label>
          <div
            class="w-full p-2 dark:bg-input/30 border-input border shadow-xs h-10.5 rounded-md flex gap-1 items-center"
          >
            <v-icon
              name="md-lockoutline"
              :size="24"
              class="text-gray-400 h-4"
            />
            <Input
              v-model="formValues.password"
              :type="showPassword ? 'text' : 'password'"
              class="w-full p-0! bg-transparent placeholder:text-gray-400 placeholder:text-xs shadow-none! border-none focus:ring-0! focus:outline-none! focus:border-none! h-full focus:rounded-none! focus:visible:ring-0 focus-visible:border-none focus-visible:outline-none"
            />
            <Button
              variant="ghost"
              type="button"
              class="hover:cursor-pointer"
              @click="showPassword = !showPassword"
            >
              <v-icon
                :name="showPassword ? 'oi-eye-closed' : 'oi-eye'"
                :size="24"
                :class="cn('text-gray-400 h-4')"
              />
            </Button>
          </div>
        </div>
        <Button
          type="submit"
          class="bg-[#855300] hover:bg-[#855300] cursor-pointer text-white w-full py-6 flex gap-2 items-center"
        >
          <v-icon
            name="ri-loader-5-fill"
            :size="24"
            class="text-white h-4' rotate animate-spin"
            v-if="isPending"
          />
          {{ isPending ? "Submitting ... " : "Login" }}</Button
        >
      </form>
      <div class="flex flex-col gap-4">
        <Button
          variant="outline"
          type="buttton"
          v-for="(opt, index) in socialLogins"
          :key="index"
          class="flex-1 flex gap-3 items-center py-3"
          @click="opt.handler"
        >
          <v-icon :name="opt.icon" animation="pulse" :size="24" />
          {{ opt.label }}
        </Button>
      </div>
      <p class="text-center">
        Don't have an account?
        <span class="inline-block ml-2">
          <RouterLink to="/auth/signup" class="text-emerald-900"
            >Signup</RouterLink
          >
        </span>
      </p>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "../ui/card/Card.vue";
import Label from "../ui/label/Label.vue";
import Input from "../ui/input/Input.vue";
import Button from "../ui/button/Button.vue";
import { RouterLink, useRouter } from "vue-router";
import { ref } from "vue";
import { socialLogins } from "@/lib/auth/index.ts";
import { cn } from "@/utils/index.ts";
import { useLogin } from "@/services/authService.ts";
import { useAuthStore } from "@/store/auth.ts";
import type { IUser } from "@/types/index.ts";

interface LoginForm {
  email: string;
  password: string;
}
const router = useRouter();
const { mutate, isPending } = useLogin();
const formValues = ref<LoginForm>({
  email: "",
  password: "",
});
const showPassword = ref(false);
const { login: loginInMemory } = useAuthStore();
const login = () => {
  mutate(formValues.value, {
    onSuccess: (res) => {
      formValues.value = {
        email: "",
        password: "",
      };
      showPassword.value = false;
      loginInMemory({
        token: res?.data?.data?.accessToken as string,
        user: res?.data?.data?.user as IUser,
      });
      router.push("/admin");
    },
  });
};
</script>

<style scoped></style>
