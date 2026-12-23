
import React, { useContext } from "react";
import { MyContext } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";

const MainProtected = () => {

  const { user, loading } = useContext(MyContext);

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default MainProtected;
