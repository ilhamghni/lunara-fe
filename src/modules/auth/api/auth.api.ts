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
      let message = "Login failed";
      try {
        const errorData = await res.json();
        message = errorData.message || message;
      } catch {
        switch (res.status) {
          case 401:
            message = "Invalid email or password";
            break;
          case 403:
            message = "Account is disabled or not verified";
            break;
          case 429:
            message = "Too many login attempts. Please try again later";
            break;
          case 500:
            message = "Server error. Please try again later";
            break;
          default:
            message = "Login failed. Please check your credentials";
        }
      }
      throw new Error(message);
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Network error. Please check your connection");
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
      let message = "Registration failed";
      try {
        const errorData = await res.json();
        message = errorData.message || message;
      } catch {
        switch (res.status) {
          case 400:
            message = "Please check your input and try again";
            break;
          case 409:
            message = "Email already exists. Please use a different email";
            break;
          case 422:
            message = "Please provide valid information";
            break;
          case 500:
            message = "Server error. Please try again later";
            break;
          default:
            message = "Registration failed. Please try again";
        }
      }
      throw new Error(message);
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Network error. Please check your connection");
  }
}
