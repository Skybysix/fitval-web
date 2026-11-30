
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch } from "../../app/hooks";
import { useLazyGetMeQuery } from "../../app/api";
import { setToken } from "./authSlice";
import { login } from "./authService";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [getMe] = useLazyGetMeQuery();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    // Comprobar los campos antes de llamar a la API
    if (!email.trim() || !password) {
      setError("Escribe el correo y la contraseña.");
      return;
    }

    setSending(true);

    try {
      // 1. Obtener el token
      const token = await login(email, password);

      // 2. Guardar el token en Redux
      dispatch(setToken(token));

      // 3. Consultar quién es el usuario
      const user = await getMe(token).unwrap();

      // 4. Redirigir según su rol
      navigate(user.role === "staff" ? "/staff" : "/classes", {
        replace: true,
      });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Entrar</h1>

      <label htmlFor="email">Correo</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p role="alert" className="error">{error}</p>}

      <button type="submit" disabled={sending}>
        {sending ? "Entrando..." : "Entrar"}
      </button>

      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </form>
  );
}
