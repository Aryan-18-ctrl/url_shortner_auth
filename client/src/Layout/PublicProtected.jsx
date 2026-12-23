
import React, { useContext } from "react";
import { MyContext } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";

const PublicProtected = () => {

  const { user, loading } = useContext(MyContext);

  if (loading) return <p>Loading...</p>;

  if (user) {
    return <Navigate to="/main/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicProtected;
