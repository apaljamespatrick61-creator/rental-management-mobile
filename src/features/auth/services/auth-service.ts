import { httpClient } from "../../../services/http/client";
import { LoginFormValues } from "../model/login-schema";

export async function login(credentials: LoginFormValues): Promise<void> {
  await httpClient.post("/auth/login", credentials);
}

export async function logout(): Promise<void> {
  await httpClient.post("/auth/logout");
}
