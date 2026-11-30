import { create } from "zustand";
import { LoginResponseData } from "./types";
import { persist, createJSONStorage, StateStorage } from "zustand/middleware";
function base64Encode(str: string) {
  return btoa(unescape(encodeURIComponent(str)));
}
function base64Decode(str: string) {
  return decodeURIComponent(escape(atob(str)));
}

type authStore = {
  data: LoginResponseData | null;
  setData: (newData: LoginResponseData) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  isVenueManager: () => boolean;
};

const cookieStorage: StateStorage = {
  getItem: (name) => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? base64Decode(match[1]) : null;
  },
  setItem: (name, value) => {
    document.cookie = `${name}=${base64Encode(value)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
  },
  removeItem: (name) => {
    document.cookie = `${name}=; path=/; max-age=0`;
  },
};

export const useAuth = create<authStore>()(
  persist(
    (set, get) => ({
      data: null,
      setData: (newData: LoginResponseData) => {
        set({ data: newData });
      },
      logout: () => {
        set({ data: null });
        document.cookie = `auth=; path=/; max-age=0`;
        cookieStorage.removeItem("auth");
      },
      isAuthenticated: () => {
        return get().data != null;
      },
      isVenueManager: () => {
        return get().data?.venueManager ?? false;
      },
    }),
    {
      name: "auth",
      storage: createJSONStorage(() => cookieStorage),
    },
  ),
);

export enum ToastType {
  SUCCESS,
  ERROR,
}

// Toast message type definition
export type ToastMessage = {
  message: string;
  duration: number;
  type: ToastType;
};

// Toast store
export const useToast = create<{
  messages: ToastMessage[];
  addMessage: (message: ToastMessage) => void;
  removeMessage: (index: number) => void;
  clearMessages: () => void;
}>()((set) => ({
  // Toast store state and actions
  messages: [],
  // Add a new toast message to the store
  addMessage: (message: ToastMessage) => {
    set((state) => ({
      messages: [...state.messages, message],
    }));
  },
  // Remove a toast message from the store by its index
  removeMessage: (index: number) => {
    set((state) => ({
      messages: state.messages.filter((_, i) => i !== index),
    }));
  },
  // Clear all toast messages from the store
  clearMessages: () => {
    set({ messages: [] });
  },
}));
