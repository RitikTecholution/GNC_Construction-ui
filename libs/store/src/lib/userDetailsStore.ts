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

  setUser: (userData: User) => void;
  logout: () => void;
}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  onboardingStep: "personas",

  setUser: (userData: User) => set({ user: userData, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
  setOnboardingStep: (onboardingStep: OnboardingStepType) => {
    // console.log("Updating onboardingStep:", onboardingStep);
    set({ onboardingStep });
  },
}));

export default useAuthStore;
