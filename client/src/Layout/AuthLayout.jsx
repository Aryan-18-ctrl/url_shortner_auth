import { Outlet } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const AuthLayout = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <main className="relative min-h-dvh bg-gray-50 text-gray-900 transition-colors dark:bg-gray-900 dark:text-gray-100">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="fixed right-4 top-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition hover:bg-gray-100 sm:right-6 sm:top-6 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
      >
        {theme === "dark" ? "☀" : "☾"}
      </button>
      <Outlet />
    </main>
  );
};

export default AuthLayout;