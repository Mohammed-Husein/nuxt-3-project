import axios from 'axios';
import jwt_decode from 'jwt-decode';
import { n as navigateTo, X as useRouter } from './server.mjs';
import { ref, computed } from 'vue';
import Swal from 'sweetalert2';
import { serialize } from 'object-to-formdata';

const HOST_DOMAIN = "https://fakestoreapi.com/";
const API_URL = `${HOST_DOMAIN}`;
const appConfig = { API_URL, HOST_DOMAIN };
var BaseRoles = /* @__PURE__ */ ((BaseRoles2) => {
  BaseRoles2["SuperAdmin"] = "SuperAdmin";
  BaseRoles2["Admin"] = "Admin";
  return BaseRoles2;
})(BaseRoles || {});
var customerController = /* @__PURE__ */ ((customerController2) => {
  customerController2["CREATE_ACCOUNT"] = "Website/Customer/Create";
  customerController2["LOGIN"] = "auth/login";
  customerController2["VERIFYLOGIN"] = "User/VerifyHostSeekerLogin";
  customerController2["CONFIRMEMAIL"] = "Website/Customer/ConfirmEmail";
  customerController2["RESETPASSWORD"] = "Website/Customer/ResetPassword";
  customerController2["FORGETPASSWORD"] = "Website/Customer/ForgetPassword";
  customerController2["RESENDCONFIRMEEMAIL"] = "Website/Customer/ResendConfirmEmailCode";
  return customerController2;
})(customerController || {});
const useToast = () => {
  return {
    success: () => {
    },
    error: () => {
    },
    info: () => {
    },
    warning: () => {
    }
  };
};
const defaultConfig = {
  baseUrl: appConfig.API_URL,
  loginEndpoint: customerController.LOGIN,
  verifyLogin: customerController.VERIFYLOGIN,
  refreshTokenEndPoint: "User/RefreshToken",
  key: "yassirwebsite"
};
let refreshPromise = null;
const useAuth = (config = defaultConfig) => {
  const { POST } = useApi();
  const loginTrigger = ref(0);
  const isLoggedIn = computed(() => {
    loginTrigger.value;
    return false;
  });
  async function EmailLogin(payload) {
    try {
      const response = await POST(config.loginEndpoint, payload, {
        error: true,
        success: "تمت العملية بنجاح"
      });
      if (response.status === 200) {
        console.log("send");
        navigateTo("/");
        return response;
      }
    } catch (er) {
      HandleLoginError(er, payload);
    }
  }
  async function VerifyLogin(payload) {
    try {
      const response = await POST(config.verifyLogin, payload, {
        error: true,
        success: "تمت العملية بنجاح"
      });
      if (response.data) {
        console.log("Response data:", response.data);
        console.log("false:", false);
        console.log("window exists:", false);
        if (false) ;
      }
      return response;
    } catch (er) {
      HandleLoginError(er, payload);
      throw er;
    }
  }
  async function singUp(payload) {
    const response = await POST(
      "users",
      payload,
      { error: true, success: "تم الارسال بنجاح" },
      { formData: true }
    );
    return response;
  }
  async function SetUserData(userData) {
    console.log(userData.accessToken, "store in userData.accessToken");
    if (!userData.accessToken || !userData.refreshToken) {
      console.error("Invalid user data: missing tokens");
      return;
    }
    refreshPromise = null;
  }
  function GetUserData() {
    return null;
  }
  function GetAccessToken() {
    return null;
  }
  function GetAccessTokenDecoded() {
    const token = GetAccessToken();
    if (token) {
      try {
        return jwt_decode(token);
      } catch (error) {
        console.error("Error decoding token:", error);
        LogOut();
        return null;
      }
    }
    return null;
  }
  function IsAdmin() {
    const roles = GetUserRoles();
    return roles?.includes(BaseRoles.SuperAdmin) || roles?.includes(BaseRoles.Admin);
  }
  function GetRefreshToken() {
    return null;
  }
  function GetRefreshTokenEndPoint() {
    return defaultConfig.refreshTokenEndPoint;
  }
  function GetUserRoles() {
    const decoded = GetAccessTokenDecoded();
    return decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || null;
  }
  function IsLoggedIn() {
    const token = GetAccessToken();
    if (!token) return false;
    try {
      const decoded = jwt_decode(token);
      const currentTime = Date.now() / 1e3;
      return decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  }
  function LogOut() {
    refreshPromise = null;
  }
  function ActionsGaurd(name, action) {
    if (name === "Public") return true;
    const roles = GetUserRoles();
    return roles?.includes(`${name}-${action}`) || roles?.includes(BaseRoles.SuperAdmin);
  }
  async function RefreshToken() {
    if (refreshPromise) {
      return refreshPromise;
    }
    {
      LogOut();
      return null;
    }
  }
  function HandleLoginError(error, requestBody) {
    if (error.response) {
      if (error.response.status == 404 || error.response.status == 403)
        return "المستخدم غير موجود .. يرجى التحقق من صحة المعلومات";
      else if (error.response.status == 400)
        return "كلمة المرور خاطئة .. يرجى التأكد من حالة الأحرف ";
      else if (error.response.status == 401 && error.response.data === "confirm your email first") {
        navigateTo(`/gotMail?email=${requestBody.email}`);
        return "يرجى تأكيد البريد الالكتروني اولا";
      } else if (error.response.status == 500)
        return "حدث خطأ في الخادم .. يرجى اعادة المحاولة";
      else return "حدث خطأ ما";
    } else return "فشلت العملية";
  }
  function GetHomePage() {
    if (IsLoggedIn()) {
      return "/dashboard";
    } else return "/";
  }
  function RequireAuth() {
    if (!isLoggedIn.value) {
      (void 0).location.href = "/?dialog-open=true";
      return false;
    }
    return true;
  }
  function SetAccessToken(token = "") {
  }
  return {
    SetAccessToken,
    GetAccessToken,
    IsAdmin,
    GetRefreshToken,
    GetUserRoles,
    IsLoggedIn,
    isLoggedIn,
    LogOut,
    GetUserData,
    ActionsGaurd,
    GetAccessTokenDecoded,
    RefreshToken,
    EmailLogin,
    SetUserData,
    GetHomePage,
    GetRefreshTokenEndPoint,
    VerifyLogin,
    singUp,
    RequireAuth
  };
};
const errorHandler = async (error) => {
  useRouter();
  const { RefreshToken, GetRefreshTokenEndPoint, LogOut, RequireAuth } = useAuth();
  let config = error?.config;
  if (error.config?.url?.includes(GetRefreshTokenEndPoint())) {
    console.log("Refresh token endpoint failed, logging out");
    LogOut();
    return Promise.reject(error);
  }
  if (error.response?.status === 401 && !error.config?.url?.includes(GetRefreshTokenEndPoint()) && !config._retry) {
    config._retry = true;
    try {
      console.log("Attempting token refresh due to 401 error");
      const token = await RefreshToken();
      if (token) {
        config.headers = config.headers || {};
        config.headers["Authorization"] = "Bearer " + token;
        return axiosIns.request(config);
      } else {
        RequireAuth();
        return Promise.reject(error);
      }
    } catch (refreshError) {
      console.error("Token refresh failed:", refreshError);
      RequireAuth();
      return Promise.reject(error);
    }
  }
  return Promise.reject(error);
};
const requestHandler = async (request) => {
  if (request.headers && false) ;
  return request;
};
const responseHandler = (response) => {
  return response;
};
const axiosIns = axios.create({
  baseURL: `${appConfig.HOST_DOMAIN}`,
  headers: {
    lang: "en",
    "X-Requested-With": "XMLHttpRequest"
  },
  timeout: 3e4
  // 30 second timeout
});
axiosIns.interceptors.request.use(requestHandler);
axiosIns.interceptors.response.use(responseHandler, errorHandler);
let defaultSerializerOptions = {
  indices: true,
  dotsForObjectNotation: true,
  noFilesWithArrayNotation: true
};
const defaultPostNotifications = {
  comfirm: false,
  success: false,
  error: true
};
const defaultGetNotification = {
  comfirm: false,
  success: false,
  error: true
};
const defaultDeleteNotification = {
  comfirm: {
    text: "This Item Will Be Deleted .. Are You Sure ? ",
    icon: "warning",
    confirmButtonText: "Yes , Delete",
    denyButtonText: "Cancel"
  },
  error: true,
  success: "تم الحذف بنجاح"
};
const useApi = () => {
  const toast = useToast();
  const handleErrorMessage = ({ response }, notifications) => {
    console.log("inside error handler");
    if (typeof notifications == "boolean" && response) {
      console.log("Error Handler Catch", response);
      if (response.data) {
        for (const key in response.data) {
          if (typeof response.data[key] === "string") {
            toast.error(response.data[key].split(" ").slice(0, 20).join(" "));
          }
        }
        if (response.data.errors) {
          for (const key in response.data.errors) {
            if (Object.prototype.hasOwnProperty.call(response.data.errors, key)) {
              const errorType = response.data.errors[key];
              if (typeof errorType == "object" && Array.isArray(errorType)) {
                errorType.forEach((msg) => {
                });
              }
            }
          }
        }
      } else if (response.message) toast.error(response.message);
      else if (response.statusText) toast.error(response.statusText);
      else ;
    }
  };
  const GET = async (url, params, notifications = defaultGetNotification, config) => {
    try {
      const response = await axiosIns.get(url, { params, ...config });
      if (notifications.success) {
        toast.success(notifications.success);
      }
      return { ...response, data: response.data };
    } catch (error) {
      if (notifications.error) handleErrorMessage(error, notifications.error);
      throw error;
    }
  };
  const POST = async (url, body = {}, notifications = defaultPostNotifications, config = {}) => {
    try {
      let response;
      if (config.formData) {
        if (typeof config.formData === "object") {
          defaultSerializerOptions = config.formData;
        }
        response = await axiosIns.post(url, serialize(body, defaultSerializerOptions), { ...config });
      } else {
        response = await axiosIns.post(url, { ...body }, { ...config });
      }
      if (notifications.success && response.status == 200) {
        if (typeof notifications.success == "string")
          toast.success(notifications.success);
        else toast.success("success");
      }
      return response;
    } catch (error) {
      if (notifications.error) {
        handleErrorMessage(error, notifications.error);
      }
      throw error;
    }
  };
  const PUT = async (url, body = {}, notifications = defaultPostNotifications, config = {}) => {
    try {
      let response;
      if (config.formData) {
        if (typeof config.formData === "object") {
          defaultSerializerOptions = config.formData;
        }
        response = await axiosIns.put(url, serialize(body, defaultSerializerOptions), { ...config });
      } else {
        response = await axiosIns.put(url, { ...body }, { ...config });
      }
      if (notifications.success && response.status == 200) {
        if (typeof notifications.success == "string")
          toast.success(notifications.success);
        else toast.success("success");
      }
      return response;
    } catch (error) {
      if (notifications.error) {
        handleErrorMessage(error, notifications.error);
      }
      throw error;
    }
  };
  const DELETE = async (url, body, params, notifications = defaultDeleteNotification, config) => {
    return new Promise((resolve, reject) => {
      if (notifications.comfirm && typeof notifications.comfirm == "object")
        Swal.fire({
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          ...notifications.comfirm
        }).then((result) => {
          if (result.isConfirmed) {
            axiosIns.delete(url, { ...params, ...config, data: body }).then((res) => {
              if (res.status == 200 && typeof notifications.success == "string") {
                if (notifications.success) toast.success(notifications.success);
              }
              resolve(res);
            }).catch((er) => {
              if (notifications.error)
                handleErrorMessage(er, notifications.error);
              reject(er);
            });
          }
        });
      else {
        axiosIns.delete(url, { ...params, ...config }).then((res) => {
          if (res.status == 200 && typeof notifications.success == "string") {
            toast.error(notifications.success);
          }
          resolve(res);
        }).catch((er) => {
          if (notifications.error)
            handleErrorMessage(er, notifications.error);
          reject(er);
        });
      }
    });
  };
  return {
    GET,
    POST,
    PUT,
    DELETE
  };
};

export { useApi as a, useAuth as u };
//# sourceMappingURL=useApi-C1L-jVfD.mjs.map
