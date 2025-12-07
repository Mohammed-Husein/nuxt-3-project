import { BaseRoles } from "@/api/enums/Roles";
import { axiosIns } from "../libs/axios";
import jwt_decode from "jwt-decode";
import type { AxiosError, AxiosResponse } from "axios";
import { customerController } from "~/api/endpoints/customer";
import appconfig from "../app.config";
import { useToast } from "./useToast";
import { useApi } from "./useApi";
import type { UserData } from "../api/dto/dashboard/auth";

type useAuthconfig = {
  baseUrl: string;
  loginEndpoint: string;
  verifyLogin:string;
  refreshTokenEndPoint: string;
  key: string;
};

const defaultConfig: useAuthconfig = {
  baseUrl: appconfig.API_URL,
  loginEndpoint: customerController.LOGIN,
  verifyLogin:customerController.VERIFYLOGIN,
  refreshTokenEndPoint: "User/RefreshToken",
  key: "yassirwebsite",
};

// Global refresh promise to prevent multiple simultaneous refresh attempts
let refreshPromise: Promise<string | null> | null = null;

export const useAuth = (config: useAuthconfig = defaultConfig) => {
  const toast = useToast();
  const { POST } = useApi();

  const loginTrigger = ref(0);
  
  const isLoggedIn = computed(() => {
    loginTrigger.value; // Track changes
    if (typeof window === 'undefined') return false;
    const userData = window.localStorage.getItem(`${config.key}-user-data`);
    return userData !== null;
  });

  // Watch for storage changes from other tabs/windows
  if (process.client) {
    window.addEventListener('storage', (e) => {
      if (e.key === `${config.key}-user-data`) {
        loginTrigger.value++;
      }
    });
  }
  async function EmailLogin(payload: any) {
    try {
      const response = await POST(config.loginEndpoint, payload, {
        error: true,
        success: "تمت العملية بنجاح",
      });
      if (response.status === 200) {
        console.log("send");
        // await SetUserData(response.data);
        navigateTo("/");
        return response;
      }
    } catch (er) {
      const result = HandleLoginError(er as AxiosError, payload);
      //toast.error(result);
      // throw new Error(result?.message);
    }
  }
async function VerifyLogin(payload: any) {
    try {
      const response = await POST(config.verifyLogin, payload, {
        error: true,
        success: "تمت العملية بنجاح",
      });
      if (response.data) {
        console.log('Response data:', response.data);
        console.log('process.client:', process.client);
        console.log('window exists:', typeof window !== 'undefined');
        
        // Store directly without checking process.client
        if (typeof window !== 'undefined') {
          const key = `${config.key}-user-data`;
          const dataStr = JSON.stringify(response.data);
          console.log('Storing key:', key);
          console.log('Storing data:', dataStr);
          window.localStorage.setItem(key, dataStr);
          console.log('Verification - stored:', window.localStorage.getItem(key));
          loginTrigger.value++;
          
          // Reload page
          setTimeout(() => {
            window.location.href = '/';
          }, 100);
        }
      }
      return response;
    } catch (er) {
      const result = HandleLoginError(er as AxiosError, payload);
      throw er;
    }
  }
   async function singUp(payload: {UserType: string, FullName: string, Email: string , PhoneNumber:number , returnObject: false }) {
      const response = await POST(
        'users',
        payload,
        { error: true, success: 'تم الارسال بنجاح' },
        { formData: true }
      );
  
    //   EmployeeList.value?.unshift(payload);
  
      return response;
    }
  async function SetUserData(userData: any) {
    console.log(userData.accessToken , 'store in userData.accessToken');
    
    if (!userData.accessToken || !userData.refreshToken) {
      console.error('Invalid user data: missing tokens');
      return;
    }
    
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(`${config.key}-user-data`, JSON.stringify(userData));
      console.log('Stored in localStorage:', window.localStorage.getItem(`${config.key}-user-data`));
      loginTrigger.value++;
    }
    
    refreshPromise = null;
  }

  function GetUserData(): UserData | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const stored = window.localStorage.getItem(`${config.key}-user-data`);
      if (stored) {
        return JSON.parse(stored);
      }
      return null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  }

  function GetAccessToken(): string | null {
    const userData = GetUserData();
    if (userData && userData.accessToken) {
      return userData.accessToken;
    }
    return null;
  }

  function GetAccessTokenDecoded(): any {
    const token = GetAccessToken();
    if (token) {
      try {
        return jwt_decode(token);
      } catch (error) {
        console.error('Error decoding token:', error);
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

  function GetRefreshToken(): string | null {
    const userData = GetUserData();
    return userData?.refreshToken || null;
  }

  function GetRefreshTokenEndPoint(): string {
    return defaultConfig.refreshTokenEndPoint;
  }

  function GetUserRoles(): string[] | null {
    const decoded = GetAccessTokenDecoded();
    return decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || null;
  }

  function IsLoggedIn(): boolean {
    const token = GetAccessToken();
    if (!token) return false;
    
    // Check if token is expired
    try {
      const decoded = jwt_decode(token) as any;
      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  }

  function LogOut() {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(`${config.key}-user-data`);
      loginTrigger.value++;
      window.location.href = '/';
    }
    
    refreshPromise = null;
  }

  function ActionsGaurd(name: string, action: string) {
    if (name === "Public") return true;
    const roles = GetUserRoles();
    return roles?.includes(`${name}-${action}`) || roles?.includes(BaseRoles.SuperAdmin);
  }

  async function RefreshToken(): Promise<string | null> {
    if (refreshPromise) {
      return refreshPromise;
    }

    const currentUserData = GetUserData();
    const refreshToken = GetRefreshToken();
    
    if (!currentUserData?.id || !refreshToken) {
      LogOut();
      return null;
    }

    refreshPromise = (async () => {
      try {
        console.log('Attempting to refresh token...');
        
        const response = await axiosIns.post(
          config.refreshTokenEndPoint,
          {
            id: currentUserData.id,
            refreshToken: refreshToken
          }
        );

        const { accessToken } = response.data;
        if (!accessToken) {
          console.error('No access token received from refresh');
          LogOut();
          return null;
        }

        const updatedUserData = {
          ...currentUserData,
          accessToken,
        };
        
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(`${config.key}-user-data`, JSON.stringify(updatedUserData));
          loginTrigger.value++;
        }
        
        console.log('Token refreshed successfully');
        
        return accessToken;
      } catch (error) {
        console.error('Token refresh failed:', error);
        LogOut();
        return null;
      } finally {
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }

  function HandleLoginError(error: Error & AxiosError, requestBody: any) {
    if (error.response) {
      if (error.response.status == 404 || error.response.status == 403)
        return "المستخدم غير موجود .. يرجى التحقق من صحة المعلومات";
      else if (error.response.status == 400)
        return "كلمة المرور خاطئة .. يرجى التأكد من حالة الأحرف ";
      else if (
        error.response.status == 401 &&
        error.response.data === "confirm your email first"
      ) {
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

  function RequireAuth(): boolean {
    if (!isLoggedIn.value) {
      window.location.href = '/?dialog-open=true';
      return false;
    }
    return true;
  }

  // Remove localStorage usage as mentioned in the original code
  function SetAccessToken(token = "") {
    // This function should probably update the cookie instead
    const userData = GetUserData();
    if (userData) {
      SetUserData({
        ...userData,
        accessToken: token
      });
    }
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
