import type { LoginCredentials, LoginResponse } from "@/features/auth/types";

const FAKE_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhZG1pbkBwYXNhcm1pa3JvLmNvbSIsIm5hbWUiOiJBZG1pbiBVc2VyIiwiaWF0IjoxNzQwOTk5OTk5fQ.fake_signature";

const VALID_CREDENTIALS = {
  email: "admin@dashboard.com",
  password: "admin123",
};

/**
 * Simulates a login API call with a 600ms delay.
 * Returns a fake JWT token on success.
 */
export async function loginService(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (
    credentials.email !== VALID_CREDENTIALS.email ||
    credentials.password !== VALID_CREDENTIALS.password
  ) {
    throw new Error("Invalid email or password.");
  }

  return {
    token: FAKE_TOKEN,
    user: {
      email: VALID_CREDENTIALS.email,
      name: "Admin User",
    },
  };
}

export function logoutService(): void {
  localStorage.removeItem("auth_token");
  localStorage.removeItem("auth_user");
  // Clear middleware cookie
  document.cookie = "auth_token=; path=/; max-age=0";
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
}

export function getStoredUser(): { email: string; name: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("auth_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { email: string; name: string };
  } catch {
    return null;
  }
}
