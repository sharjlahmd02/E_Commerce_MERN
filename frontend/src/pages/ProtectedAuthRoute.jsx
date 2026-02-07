import { Navigate } from "react-router-dom";

const ProtectedAuthRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // If logged in → redirect to home
  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedAuthRoute;
