// import Cookies from "js-cookie";
import { OnboardingStepType, User } from "./types";
import { create } from "zustand";

// Define the user type
// interface User {
//   name: string;
//   email: string;
//   picture?: string; // optional property for user's profile image
// }

// Define the state structure
interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  onboardingStep: OnboardingStepType;
  setOnboardingStep: (onboardingStep: OnboardingStepType) => void;
  roles: any

  isAdminRole: boolean;
  setIsAdminRole: (value: boolean) => void;

  setUser: (userData: User) => void;
  logout: () => void;
  setRoles(roles: any):any;

}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  onboardingStep: "personas",
  roles: [],

  isAdminRole: false,
  setIsAdminRole: (value: boolean) => set({ isAdminRole: value }),

  setUser: (userData: User) => set({ user: userData, isLoggedIn: true }),
  setRoles: (roles:any) => {
    set({ roles });
  },
  logout: () => set({ user: null, isLoggedIn: false }),
  setOnboardingStep: (onboardingStep: OnboardingStepType) => {
    // console.log("Updating onboardingStep:", onboardingStep);
    set({ onboardingStep });
  },
}));

export default useAuthStore;
