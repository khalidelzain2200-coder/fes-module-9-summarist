import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SubscriptionPlan = "basic" | "premium" | "premium-plus";

export interface User {
  email: string;
  plan: SubscriptionPlan;
}

interface StoredAccount {
  email: string;
  password: string;
  plan: SubscriptionPlan;
}

interface AuthState {
  user: User | null;
  isModalOpen: boolean;
  modalMode: "login" | "signup";
  error: string | null;
}

const USERS_KEY = "summarist_users";
const CURRENT_USER_KEY = "summarist_current_user";

function loadStoredUsers(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users: StoredAccount[]) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
}

function loadCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.email === "string") {
      return {
        email: parsed.email,
        plan: parsed.plan || "basic",
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveCurrentUser(user: User | null) {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const initialState: AuthState = {
  user: loadCurrentUser(),
  isModalOpen: false,
  modalMode: "login",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openAuthModal(state, action: PayloadAction<"login" | "signup" | undefined>) {
      state.isModalOpen = true;
      state.modalMode = action.payload ?? "login";
      state.error = null;
    },
    closeAuthModal(state) {
      state.isModalOpen = false;
      state.error = null;
    },
    setModalMode(state, action: PayloadAction<"login" | "signup">) {
      state.modalMode = action.payload;
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
    loginUser(
      state,
      action: PayloadAction<{ email: string; password: string }>
    ) {
      const email = action.payload.email.trim().toLowerCase();
      const password = action.payload.password;

      if (!isValidEmail(email)) {
        state.error = "Invalid email";
        return;
      }
      if (password.length < 6) {
        state.error = "Password must be at least 6 characters";
        return;
      }

      const users = loadStoredUsers();
      // Always support guest@gmail.com / guest123
      if (email === "guest@gmail.com") {
        if (password !== "guest123") {
          state.error = "Incorrect password";
          return;
        }
        const existingGuest = users.find((u) => u.email === "guest@gmail.com");
        const guestUser: User = {
          email: "guest@gmail.com",
          plan: existingGuest?.plan ?? "basic",
        };
        state.user = guestUser;
        state.isModalOpen = false;
        state.error = null;
        saveCurrentUser(guestUser);
        return;
      }

      const found = users.find((u) => u.email === email);
      if (!found) {
        state.error = "User not found";
        return;
      }
      if (found.password !== password) {
        state.error = "Incorrect password";
        return;
      }

      const loggedIn: User = { email: found.email, plan: found.plan };
      state.user = loggedIn;
      state.isModalOpen = false;
      state.error = null;
      saveCurrentUser(loggedIn);
    },
    registerUser(
      state,
      action: PayloadAction<{ email: string; password: string }>
    ) {
      const email = action.payload.email.trim().toLowerCase();
      const password = action.payload.password;

      if (!isValidEmail(email)) {
        state.error = "Invalid email";
        return;
      }
      if (password.length < 6) {
        state.error = "Password must be at least 6 characters";
        return;
      }

      const users = loadStoredUsers();
      if (
        email === "guest@gmail.com" ||
        users.some((u) => u.email === email)
      ) {
        state.error = "Email already registered";
        return;
      }

      const newAccount: StoredAccount = {
        email,
        password,
        plan: "basic",
      };
      users.push(newAccount);
      saveStoredUsers(users);

      const newUser: User = { email, plan: "basic" };
      state.user = newUser;
      state.isModalOpen = false;
      state.error = null;
      saveCurrentUser(newUser);
    },
    loginAsGuest(state) {
      const users = loadStoredUsers();
      const existingGuest = users.find((u) => u.email === "guest@gmail.com");
      const guestUser: User = {
        email: "guest@gmail.com",
        plan: existingGuest?.plan ?? "basic",
      };
      state.user = guestUser;
      state.isModalOpen = false;
      state.error = null;
      saveCurrentUser(guestUser);
    },
    logoutUser(state) {
      state.user = null;
      state.error = null;
      saveCurrentUser(null);
    },
    upgradePlan(state, action: PayloadAction<SubscriptionPlan>) {
      if (!state.user) return;
      state.user.plan = action.payload;
      saveCurrentUser(state.user);

      const users = loadStoredUsers();
      const idx = users.findIndex((u) => u.email === state.user!.email);
      if (idx >= 0) {
        users[idx].plan = action.payload;
      } else {
        users.push({
          email: state.user.email,
          password: state.user.email === "guest@gmail.com" ? "guest123" : "",
          plan: action.payload,
        });
      }
      saveStoredUsers(users);
    },
  },
});

export const {
  openAuthModal,
  closeAuthModal,
  setModalMode,
  clearAuthError,
  loginUser,
  registerUser,
  loginAsGuest,
  logoutUser,
  upgradePlan,
} = authSlice.actions;

export default authSlice.reducer;
