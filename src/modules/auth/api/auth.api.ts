import { AuthFormData, AuthResponse } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function login(data: AuthFormData): Promise<AuthResponse> {
  try {
    const res = await fetch(`${apiUrl}/api/authentication/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      let message = "Login gagal";
      try {
        const errorData = await res.json();
        message = errorData.message || message;
      } catch {
        switch (res.status) {
          case 401:
            message = "Email atau kata sandi tidak valid";
            break;
          case 403:
            message = "Akun dinonaktifkan atau belum diverifikasi";
            break;
          case 429:
            message = "Terlalu banyak percobaan login. Silakan coba lagi nanti";
            break;
          case 500:
            message = "Kesalahan server. Silakan coba lagi nanti";
            break;
          default:
            message = "Login gagal. Silakan periksa kredensial Anda";
        }
      }
      throw new Error(message);
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Kesalahan jaringan. Silakan periksa koneksi Anda");
  }
}

export async function register(data: AuthFormData): Promise<AuthResponse> {
  try {
    const res = await fetch(`${apiUrl}/api/authentication/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      let message = "Pendaftaran gagal";
      try {
        const errorData = await res.json();
        message = errorData.error || errorData.message || message;

        if (errorData.error === "Email already Exist") {
          message = "Email sudah terdaftar. Silakan gunakan email lain";
        }
      } catch {
        switch (res.status) {
          case 400:
            message = "Silakan periksa input Anda dan coba lagi";
            break;
          case 409:
            message = "Email sudah terdaftar. Silakan gunakan email lain";
            break;
          case 422:
            message = "Silakan berikan informasi yang valid";
            break;
          case 500:
            message = "Kesalahan server. Silakan coba lagi nanti";
            break;
          default:
            message = "Pendaftaran gagal. Silakan coba lagi";
        }
      }
      throw new Error(message);
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Kesalahan jaringan. Silakan periksa koneksi Anda");
  }
}