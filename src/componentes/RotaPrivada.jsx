import { Navigate, useLocation } from "react-router-dom";

function RotaPrivada({ children }) {
  const autenticado = localStorage.getItem("autenticado") === "true";
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default RotaPrivada;
