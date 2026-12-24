
import React, { useContext } from "react";
import { MyContext } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";
import Loader from "../components/Loader";

const MainProtected = () => {

  const { user, loading } = useContext(MyContext);

  if (loading) return <Loader />;

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default MainProtected;
