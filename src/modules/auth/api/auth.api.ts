import { AuthFormData, AuthResponse } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function login(data: AuthFormData): Promise<AuthResponse> {
  const res = await fetch(`${apiUrl}/api/authentication/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Login Gagal";
    try {
      const errorData = await res.json();
      message = errorData.message || message;
    } catch {
    }
    throw new Error(message);
  }
  return res.json();
}

export async function register(data: AuthFormData): Promise<AuthResponse> {
  const res = await fetch(`${apiUrl}/api/authentication/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Registrasi berhasil";
    try {
      const errorData = await res.json();
      message = errorData.message || message;
    } catch {}
    throw new Error(message);
  }
  return res.json();
}
