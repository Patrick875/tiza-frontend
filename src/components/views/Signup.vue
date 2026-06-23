<template>
  <div class="flex-1 flex flex-col justify-center">
    <Card class="p-6">
      <div>
        <p class="text-3xl font-semibold text-[#171D1C]">Create your account</p>
        <p class="mt-1 text-[#6D7A77] font-light">
          Start earning and saving within your community today.
        </p>
      </div>

      <form @submit.prevent="signup" class="flex flex-col gap-4">
        <div class="w-full flex flex-col lg:flex-row gap-2 lg:items-center">
          <div class="space-y-4 flex-1">
            <Label>First name</Label>
            <Input v-model="formValues.first_name" type="text" class="h-10.5" />
          </div>
          <div class="space-y-4 flex-1">
            <Label>Last name</Label>
            <Input v-model="formValues.last_name" type="text" class="h-10.5" />
          </div>
        </div>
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
          <Label>Phone</Label>
          <div
            class="w-full p-2 dark:bg-input/30 border-input border shadow-xs h-10.5 rounded-md flex gap-1 items-center"
          >
            <v-icon
              name="md-phone-twotone"
              :size="24"
              class="text-gray-400 h-4"
            />

            <Input
              v-model="formValues.phone"
              class="w-full p-0! bg-transparent placeholder:text-gray-400 placeholder:text-xs shadow-none! border-none focus:ring-0! focus:outline-none! focus:border-none! h-full focus:rounded-none! focus:visible:ring-0 focus-visible:border-none focus-visible:outline-none"
              type="text"
              placeholder="+250780123456"
            />
          </div>
        </div>
        <div class="space-y-4 flex-1">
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
        <div class="space-y-4 flex-1">
          <Label>Confirm Password</Label>

          <div
            class="w-full p-2 dark:bg-input/30 border-input border shadow-xs h-10.5 rounded-md flex gap-1 items-center"
          >
            <v-icon
              name="oi-shield-check"
              :size="24"
              :class="
                cn('text-gray-400 h-4', passwordMatch && 'text-emerald-500')
              "
            />
            <Input
              v-model="formValues.password_confirm"
              :type="showConfirmPassword ? 'text' : 'password'"
              class="w-full p-0! bg-transparent placeholder:text-gray-400 placeholder:text-xs shadow-none! border-none focus:ring-0! focus:outline-none! focus:border-none! h-full focus:rounded-none! focus:visible:ring-0 focus-visible:border-none focus-visible:outline-none"
            />
            <Button
              variant="ghost"
              type="button"
              class="hover:cursor-pointer"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <v-icon
                :name="showConfirmPassword ? 'oi-eye-closed' : 'oi-eye'"
                :size="24"
                :class="cn('text-gray-400 h-4')"
              />
            </Button>
          </div>
        </div>
        <Button
          type="submit"
          class="bg-[#855300] hover:bg-[#855300] text-white w-full h-12 cursor-pointer"
        >
        <v-icon
            name="ri-loader-5-fill"
            :size="24"
            class="text-white h-4' rotate animate-spin"
            v-if="isPending"
          />
          {{ isPending ? "Submitting ... " : "Create account" }}</Button

          
        </Button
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
        Already have an account?
        <span class="inline-block ml-2">
          <RouterLink to="/auth" class="text-emerald-900">Login</RouterLink>
        </span>
      </p>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import Card from "../ui/card/Card.vue";
import { socialLogins } from "@/lib/auth/index.ts";
import Input from "../ui/input/Input.vue";
import Label from "../ui/label/Label.vue";
import Button from "../ui/button/Button.vue";
import { cn } from "@/utils/index.ts";
import { useSignup } from "@/services/authService.ts";
import { useRouter } from "vue-router";

interface SignupForm {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  password: string;
  password_confirm: string;
}

const initialFormValues: SignupForm = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  password: "",
  password_confirm: "",
};

const router=useRouter()

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const formValues = ref<SignupForm>(initialFormValues);
const passwordMatch = computed(() => {
  return (
    formValues.value.password &&
    formValues.value.password_confirm &&
    formValues.value.password === formValues.value.password_confirm
  );
});

const {mutate,isPending}=useSignup()
const signup = () => {
  const {first_name,last_name,password,phone,email}=formValues.value
  mutate({
    first_name,
    last_name,
    email,
    phone,
    password
  },{
    onSuccess:()=>{
      formValues.value={
        first_name: "",
        last_name: "",
        phone: "",
        email: "",
        password: "",
        password_confirm: "",
      }
      router.push('/auth')
    }
  })
};
</script>

<style scoped></style>
