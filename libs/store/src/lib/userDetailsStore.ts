import { create } from "zustand";
import { OnboardingStepType,  } from "./types"; // Assuming types are defined elsewhere

// Define the user type (if not already defined)
interface User {
  name: string;
  email: string;
  picture?: string;
  accessToken?: string; 
}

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
}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  onboardingStep: "personas",
  roles: [],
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
}));

export default useAuthStore;
