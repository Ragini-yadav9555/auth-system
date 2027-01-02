import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
function ProtectedRoutes({ children }) {
  const { user, loading } = useUser();
  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (user) {
    return children;
  }

  return <Navigate to="/login" />;
}

export default ProtectedRoutes;
