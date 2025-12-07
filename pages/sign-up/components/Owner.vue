<script lang="ts" setup>
  import { Field, ErrorMessage, useForm } from "vee-validate";
  import * as yup from "yup";
  import type { UserSignUpInterface } from "~/types/Auth";

  const emit = defineEmits<{
    submit: [data: UserSignUpInterface];
  }>();

  const { t } = useI18n();
  const { singUp } = useAuth();
  const isLoading = ref(false);

  const phoneNumber = ref("");
  const isPhoneValid = ref(false);
  const showPhoneError = ref(false);

  const schema = yup.object({
    fullName: yup.string().required(t("auth.fieldRequired")),
    email: yup
      .string()
      .email(t("auth.emailInvalid"))
      .required(t("auth.fieldRequired")),
  });

  const { handleSubmit, resetForm } = useForm<
    Omit<UserSignUpInterface, "phoneNumber">
  >({
    validationSchema: schema,
  });

  const onPhoneInput = (phone: string, phoneObject: any) => {
    phoneNumber.value = phone;
    isPhoneValid.value = phoneObject?.valid || false;
    if (showPhoneError.value) {
      showPhoneError.value = false;
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    if (!phoneNumber.value || !isPhoneValid.value) {
      showPhoneError.value = true;
      return;
    }

    isLoading.value = true;
    try {
      const payload = {
        UserType: "Host",
        FullName: values.fullName,
        Email: values.email,
        PhoneNumber: phoneNumber.value.replace(/\s/g, ""),
        returnObject: false,
      };
      await singUp(payload);
      emit("submit", { ...values, phoneNumber: phoneNumber.value });
      resetForm();
      phoneNumber.value = "";
      isPhoneValid.value = false;
    } catch (error) {
      console.error("SignUp error:", error);
    } finally {
      isLoading.value = false;
    }
  });
</script>

<template>
  <div>
    <form @submit="onSubmit" class="w-full space-y-5">
      <!-- Full Name -->
      <div class="relative">
        <VIcon class="text-gray-400 absolute top-[35px] start-3"
          >mdi-account</VIcon
        >
        <Field
          validate-on-input
          name="fullName"
          :placeholder="t('auth.fullName')"
          class="primary-input ps-12 w-full h-full"
        ></Field>
        <ErrorMessage name="fullName" class="text-red-600 text-sm mt-1 block" />
      </div>

      <!-- Email -->
      <div class="relative">
        <VIcon class="text-gray-400 absolute top-[35px] start-3"
          >mdi-email</VIcon
        >
        <Field
          validate-on-input
          name="email"
          :placeholder="t('auth.email')"
          class="primary-input ps-12 w-full h-full"
        ></Field>
        <ErrorMessage name="email" class="text-red-600 text-sm mt-1 block" />
      </div>

      <!-- Phone Number -->

      <!-- Phone Number -->
      <div class="relative" dir="ltr">
        <VIcon class="text-gray-400 absolute top-[35px] start-[92%]"
          >mdi-phone</VIcon
        >
        <vue-tel-input
          v-model="phoneNumber"
          mode="international"
          :default-country="'SY'"
          :preferred-countries="['SA', 'AE', 'EG']"
          :valid-characters-only="true"
          class="vue-phone-input w-full h-full"
          :input-options="{
            showDialCode: true,
            placeholder: t('auth.phoneNumberPlaceholder'),
          }"
          @on-input="onPhoneInput"
        />
      </div>
      <p
        v-if="showPhoneError && !isPhoneValid"
        class="text-red-600 text-sm mt-1"
      >
        {{ t("auth.phoneNumberInvalid") }}
      </p>

      <p class="text-center text-xs sm:text-sm text-gray-600 mt-5">
        {{ t("auth.signUpVerificationMessage") }}
      </p>

      <div class="flex justify-center items-center !mt-8">
        <button
          class="primary-btn w-3/4 md:w-1/2 py-2 rounded-md"
          type="submit"
          :disabled="isLoading"
        >
          <span v-if="!isLoading">{{ t("auth.continue") }}</span>
          <v-progress-circular v-else indeterminate size="20" width="2" />
        </button>
      </div>
    </form>
  </div>
</template>
