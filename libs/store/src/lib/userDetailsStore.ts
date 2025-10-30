import { create } from "zustand";
import { OnboardingStepType, User } from "./types"; // Assuming types are defined elsewhere

// Define the user type (if not already defined)
// interface User {
//   _id: string;
//   email: string;
//   accessToken: string; // access token for App Sec auth
//   firstname: string;
//   lastname: string;
//   userValidity: string;
//   deviceId: string;
//   provider: Provider;
//   iat: number;
//   exp: number;
//   jti: string;
//   phone?: number; // Phone number appears in the JWT, but not consistently in all parts of the data.
//   roles: any;

// }

// Define the state structure for the store
interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  onboardingStep: OnboardingStepType;
  setOnboardingStep: (onboardingStep: OnboardingStepType) => void;
  roles: string[]; 
  rolePermissions: Record<string, any>; 
  isAdminRole: boolean;
  setIsAdminRole: (value: boolean) => void;

  setUser: (userData: User) => void;
  logout: () => void;
  setRoles: (roles: string[]) => void; 
  setRolePermissions: (permissions: Record<string, any>) => void; 
  setAccessToken: (accessToken: string) => void;
}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  onboardingStep: "personas",
  roles: [],
  // TODO: make rolePermissions to false to test actual Role API
  rolePermissions: {
    read: false,
    create: false,
    update: false,
    delete: false
  }, // Initialize as an empty object

  isAdminRole: false,
  setIsAdminRole: (value: boolean) => set({ isAdminRole: value }),

  setUser: (userData: User) => set({ user: userData, isLoggedIn: true }),

  setRoles: (roles: string[]) => set({ roles }),

  setRolePermissions: (permissions: Record<string, any>) => set({ rolePermissions: permissions }),

  logout: () => set({ user: null, isLoggedIn: false }),

  setOnboardingStep: (onboardingStep: OnboardingStepType) => set({ onboardingStep }),

  setAccessToken: (accessToken: string) => set((state) => ({
    user: state.user ? { ...state.user, accessToken } : null, 
}))
}));

export default useAuthStore;
