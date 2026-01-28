import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ roles, children }) => {
  const role = localStorage.getItem("role");

  if (!roles.includes(role)) {
    return <Navigate to="/unauthorized" />;
  }
  return children;
};

export default ProtectedRoute;
