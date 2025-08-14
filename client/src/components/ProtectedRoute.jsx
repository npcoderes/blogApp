import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Spin, message } from "antd";
import { useLayoutEffect } from "react";

const ProtectedRoute = ({ children, requiredRole = "reader" }) => {
  const { isAuthenticated, token, user, userRole, isInitialized, isLoading } =
    useSelector((state) => state.auth);
  const location = useLocation();

  console.log("step 1");

  if (!isInitialized || isLoading) {
    console.log("step 1.1");
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  console.log("step 2");

  // Redirect to login if not authenticated
  if (!isAuthenticated || !token || userRole === "invalid") {
    console.log("step 2.1");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  console.log("step 3");

  // Check role permissions
  const hasRequiredRole = () => {
    switch (requiredRole) {
      case "admin":
        return userRole === "admin";
      case "author":
        return userRole === "admin" || userRole === "author";
      case "reader":
        return (
          userRole === "admin" || userRole === "author" || userRole === "reader"
        );
      default:
        return true;
    }
  };

  console.log("step 4");

  if (!hasRequiredRole()) {
    message.warning(`Access denied. ${requiredRole} role required.`);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
