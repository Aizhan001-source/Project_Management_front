export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface UserRegister {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
}

export interface RegisterResponse {
  user: User;
  access_token?: string; 
}