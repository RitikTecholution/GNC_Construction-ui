import { AxiosRequestHeaders, Method } from "axios";
import axios from "axios";
import { useAuthStore } from "@libs/store";

export const axiosInstance = axios.create({});
const { user } = useAuthStore.getState();
const handleUnauthorized = () => {
    window.location.href = "accessDenied"
};

// API Connector for making API calls
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Redirect to auth handler
      handleUnauthorized();
    }
    return Promise.reject(error);
  }
);


export const apiConnector = (
  method: Method,
  url: string,
  bodyData?: object | null,
  headers?: AxiosRequestHeaders,
  params?: string | object
) => {
  console.log("user1123", user)
  const csrfToken = sessionStorage.getItem('csrf') || getCookie('next-auth.csrf-token'); // Retrieve CSRF from sessionStorage or Cookie
  const accessToken = user?.accessToken || sessionStorage.getItem('token'); // Get access token from the user or sessionStorage

  console.log('CSRF Token:', csrfToken);
  console.log('Access Token:', accessToken);

  const cookies = csrfToken ? `next-auth.csrf-token=${csrfToken}` : ''; // Build the cookie string

  return axios({
    method,
    url,
    data: bodyData ?? null,
    headers: {
      ...headers,
      ...(accessToken && { Authorization: `Bearer ${accessToken}` })
    },
    params: params ?? undefined,
    withCredentials: true
  });
};

// Utility function to get cookie by name
function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  console.log("cookiee",value )
  const parts = value.split(`; ${name}=`);
  console.log("parts", parts)
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

