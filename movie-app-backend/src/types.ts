export interface RegisterResponse extends UserInfo {}

export interface LoginResponse {
  token: string;
  id: string;
}

export interface UserInfo {
  id: string;
  username: string;
}

export interface Context {
  userInfo: UserInfo | null;
}

export interface DeleteResponse {
  response: boolean;
}

export interface Response {
  id: string;
  movieName: string;
}
