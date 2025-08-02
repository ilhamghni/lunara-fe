export interface AuthFormData {
  email: string;
  name: string;
  password: string;
}

export interface AuthError {
  error: string;
}

export interface AuthResponse {
  user?: {
    email: string;
    access_token: string;
  };
}