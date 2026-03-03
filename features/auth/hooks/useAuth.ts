"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  loginService,
  logoutService,
  getStoredToken,
  getStoredUser,
} from "@/features/auth/services/authService";
import type { AuthState, LoginCredentials } from "@/features/auth/types";

interface UseAuthReturn extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const token = getStoredToken();
    const user = getStoredUser();
    if (token && user) {
      setAuthState({ user, token, isAuthenticated: true });
    }
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await loginService(credentials);
        localStorage.setItem("auth_token", response.token);
        localStorage.setItem("auth_user", JSON.stringify(response.user));
        // Set cookie so Next.js middleware can read it for SSR route protection
        document.cookie = `auth_token=${response.token}; path=/; max-age=86400`;
        setAuthState({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
        });
        router.push("/dashboard");
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Something went wrong.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  const logout = useCallback(() => {
    logoutService();
    setAuthState({ user: null, token: null, isAuthenticated: false });
    router.push("/login");
  }, [router]);

  return { ...authState, login, logout, isLoading, error };
}
