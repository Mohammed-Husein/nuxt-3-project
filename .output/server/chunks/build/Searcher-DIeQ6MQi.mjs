import { defineComponent, ref, resolveComponent, mergeProps, withCtx, createTextVNode, unref, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useForm, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { B as useI18n } from './server.mjs';
import { u as useAuth } from './useApi-C1L-jVfD.mjs';
import { V as VIcon } from './intersectionObserver-Br5mJc1D.mjs';
import { V as VProgressCircular } from './VProgressCircular-Ct07rmmo.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'pinia';
import 'vue-router';
import 'vue-sonner';
import 'axios';
import 'jwt-decode';
import 'sweetalert2';
import 'object-to-formdata';
import './tag-Bu6quDOl.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Searcher",
  __ssrInlineRender: true,
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const { t } = useI18n();
    const { singUp } = useAuth();
    const isLoading = ref(false);
    const phoneNumber = ref("");
    const isPhoneValid = ref(false);
    const showPhoneError = ref(false);
    const schema = yup.object({
      fullName: yup.string().required(t("auth.fieldRequired")),
      email: yup.string().email(t("auth.emailInvalid")).required(t("auth.fieldRequired"))
    });
    const { handleSubmit, resetForm } = useForm({
      validationSchema: schema
    });
    const onPhoneInput = (phone, phoneObject) => {
      phoneNumber.value = phone;
      isPhoneValid.value = phoneObject?.valid || false;
      if (showPhoneError.value) {
        showPhoneError.value = false;
      }
    };
    handleSubmit(async (values) => {
      if (!phoneNumber.value || !isPhoneValid.value) {
        showPhoneError.value = true;
        return;
      }
      isLoading.value = true;
      try {
        const payload = {
          UserType: "Seeker",
          FullName: values.fullName,
          Email: values.email,
          PhoneNumber: phoneNumber.value.replace(/\s/g, ""),
          returnObject: false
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_vue_tel_input = resolveComponent("vue-tel-input");
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "w-full space-y-5" }, _attrs))}><div class="relative">`);
      _push(ssrRenderComponent(VIcon, { class: "text-gray-400 absolute top-[35px] start-3" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`mdi-account`);
          } else {
            return [
              createTextVNode("mdi-account")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Field), {
        "validate-on-input": "",
        name: "fullName",
        placeholder: unref(t)("auth.fullName"),
        class: "primary-input ps-12 w-full h-full"
      }, null, _parent));
      _push(ssrRenderComponent(unref(ErrorMessage), {
        name: "fullName",
        class: "text-red-600 text-sm mt-1 block"
      }, null, _parent));
      _push(`</div><div class="relative">`);
      _push(ssrRenderComponent(VIcon, { class: "text-gray-400 absolute top-[35px] start-3" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`mdi-email`);
          } else {
            return [
              createTextVNode("mdi-email")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Field), {
        "validate-on-input": "",
        name: "email",
        placeholder: unref(t)("auth.email"),
        class: "primary-input ps-12 w-full h-full"
      }, null, _parent));
      _push(ssrRenderComponent(unref(ErrorMessage), {
        name: "email",
        class: "text-red-600 text-sm mt-1 block"
      }, null, _parent));
      _push(`</div><div class="relative" dir="ltr">`);
      _push(ssrRenderComponent(VIcon, { class: "text-gray-400 absolute top-[35px] start-[92%]" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`mdi-phone`);
          } else {
            return [
              createTextVNode("mdi-phone")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_vue_tel_input, {
        modelValue: unref(phoneNumber),
        "onUpdate:modelValue": ($event) => isRef(phoneNumber) ? phoneNumber.value = $event : null,
        mode: "international",
        "default-country": "SY",
        "preferred-countries": ["SA", "AE", "EG"],
        "valid-characters-only": true,
        class: "vue-phone-input w-full h-full",
        "input-options": { showDialCode: true, placeholder: unref(t)("auth.phoneNumberPlaceholder") },
        onOnInput: onPhoneInput
      }, null, _parent));
      _push(`</div>`);
      if (unref(showPhoneError) && !unref(isPhoneValid)) {
        _push(`<p class="text-red-600 text-sm mt-1">${ssrInterpolate(unref(t)("auth.phoneNumberInvalid"))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="text-center text-xs sm:text-sm text-gray-600 mt-5">${ssrInterpolate(unref(t)("auth.signUpVerificationMessage"))}</p><div class="flex justify-center items-center !mt-8"><button class="w-3/4 md:w-1/2 !rounded-md primary-btn py-2" type="submit"${ssrIncludeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
      if (!unref(isLoading)) {
        _push(`<span>${ssrInterpolate(unref(t)("auth.continue"))}</span>`);
      } else {
        _push(ssrRenderComponent(VProgressCircular, {
          indeterminate: "",
          size: "20",
          width: "2"
        }, null, _parent));
      }
      _push(`</button></div></form>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/sign-up/components/Searcher.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=Searcher-DIeQ6MQi.mjs.map
