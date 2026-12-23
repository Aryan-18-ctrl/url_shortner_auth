import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#F5F7FA]">
      <h1 className="text-8xl font-bold text-blue-600">404</h1>

      <h2 className="text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="text-gray-500">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;