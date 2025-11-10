import * as utf8 from "utf8";
export function replaceAsteriskInAnchor(inputString: string): string {
  // to match an anchor tag with asterisk inside
  const regex = /<a [^>]*>.*?<\/a>/g;
  // Check if the inputString contains an anchor tag with asterisk and replace it
  const replacedString = inputString.replace(regex, (match) => {
    // Replace asterisk inside the anchor tag with &ast;
    return match.replace(/\*/g, "&ast;");
  });
  return replacedString;
}

export const encodeParam = (param: unknown): string => {
  if (!param || typeof param !== "string") {
    return "";
  }
  return utf8.encode(param);
};

// Type definitions for user data
export interface UserRole {
  name: string;
  permissions?: string[];
}

export interface UserMeResponse {
  accessToken?: string;
  role?: UserRole[];
  email?: string;
  name?: string;
  [key: string]: unknown;
}

/**
 * Fetches user data from the /me API endpoint
 * @returns Promise containing user data with access token and roles
 */
export const fetchUserMe = async (): Promise<{
  success: boolean;
  data?: UserMeResponse;
  accessToken?: string;
  roles?: UserRole[];
  error?: string;
}> => {
  const BASE_URL = process.env.VITE_APPSEC_URL || "";

  try {
    const res = await fetch(`${BASE_URL}/api/user/me`, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
      },
    });

    if (!res.ok) {
      console.error("Failed to fetch /me:", res.status);
      return {
        success: false,
        error: `HTTP ${res.status}: ${res.statusText}`,
      };
    }

    const data = await res.json();

    return {
      success: true,
      data,
      accessToken: data.accessToken,
      roles: data?.role || [],
    };
  } catch (err) {
    console.error("fetchUserMe failed:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error occurred",
    };
  }
};

/**
 * Fetches only the access token from the /me API endpoint
 * @returns Promise containing the access token or null if failed
 */
export const fetchAccessToken = async (): Promise<string | null> => {
  try {
    const result = await fetchUserMe();
    if (result.accessToken) {
      // Update Zustand store and sessionStorage
      const { setAccessToken } = require("@libs/store").useAuthStore.getState();
      setAccessToken(result.accessToken);
      sessionStorage.setItem("pce_token", result.accessToken);
    }
    return result.success ? result.accessToken || null : null;
  } catch (err) {
    console.error("fetchAccessToken failed:", err);
    return null;
  }
};
