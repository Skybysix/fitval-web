import type { User } from "../../app/types";

type StoredUser = User & { password: string };

// Login simulado con json-server
export async function login(
  email: string,
  password: string,
): Promise<string> {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/users?email=${encodeURIComponent(email)}`,
  );

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  const users: StoredUser[] = await response.json();

  const found = users.find((user) => user.password === password);

  if (!found) {
    throw new Error("Correo o contraseña incorrectos.");
  }

  return `token-fake-${found.id}`;
}