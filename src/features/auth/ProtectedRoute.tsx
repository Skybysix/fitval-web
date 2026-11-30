import { Navigate, Outlet } from "react-router";
import type { User } from "../../app/types";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role?: User["role"];
};

export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { token, user, isLoading } = useCurrentUser();

  // Si no hay sesión, volver al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Esperar a recuperar los datos del usuario
  if (isLoading) {
    return <p>Cargando...</p>;
  }

  // Si no se encuentra el usuario, volver al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si tiene sesión, pero no el rol necesario, volver al inicio
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}