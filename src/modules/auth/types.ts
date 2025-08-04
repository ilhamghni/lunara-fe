export interface AuthFormData {
  email: string;
  name: string;
  password: string;
}

export interface AuthError {
  error: string;
}

export interface AuthResponse {
  data?: {
    email: string;
    access_token: string;
  };
}