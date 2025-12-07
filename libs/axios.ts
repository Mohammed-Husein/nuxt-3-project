import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";
import appConfig from "../app.config";
import jwt_decode from "jwt-decode";

const STORAGE_KEY = 'yassirwebsite-user-data';

const getStoredData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const getAccessToken = () => {
  const data = getStoredData();
  return data?.accessToken || null;
};

const errorHandler = async (error: AxiosError) => {
  const router = useRouter();
  const { RefreshToken, GetRefreshTokenEndPoint, LogOut , RequireAuth } = useAuth();
  let config: AxiosRequestConfig | undefined | any = error?.config;

  if (error.config?.url?.includes(GetRefreshTokenEndPoint())) {
    console.log("Refresh token endpoint failed, logging out");
    LogOut();
    return Promise.reject(error);
  }

  if (
    error.response?.status === 401 &&
    !error.config?.url?.includes(GetRefreshTokenEndPoint()) &&
    !config._retry
  ) {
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

const tokenExpirationThreshold = 60 * 5; // 5 minutes threshold for token refresh

const requestHandler = async (request: AxiosRequestConfig) => {
  // Add language header
  if (request.headers && typeof window !== 'undefined') {
    const locale = window.localStorage.getItem("locale") || "en";
    request.headers["lang"] = locale;
  }

  // Get token directly from localStorage
  const accessToken = getAccessToken();
  
  if (accessToken && request.headers) {
    request.headers["Authorization"] = `Bearer ${accessToken}`;
    console.log('Token added to request:', accessToken.substring(0, 20) + '...');
  }

  return request;
};

const responseHandler = (response: AxiosResponse) => {
  return response;
};

const axiosIns = axios.create({
  baseURL: `${appConfig.HOST_DOMAIN}`,
  headers: {
    lang: "en",
    "X-Requested-With": "XMLHttpRequest",
  },
  timeout: 30000, // 30 second timeout
});

axiosIns.interceptors.request.use(requestHandler as any);
axiosIns.interceptors.response.use(responseHandler, errorHandler);

export { axiosIns };
