
import React, { useContext } from "react";
import { Link } from "react-router";
import { MyContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { logout, user } = useContext(MyContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl dark:border-gray-700 dark:bg-gray-900/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
       <div className="flex items-center gap-2 ">
           <img className="sm:w-10 sm:h-[40px] w-8 h-[35px]" src="../favicon.png" alt="logo"></img>
         <Link to="/main/dashboard" className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">
          Link<span className="text-blue-600 dark:text-blue-400">Short</span>
        </Link> 
       
       </div>
      
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex cursor-pointer h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-700 transition hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
            )}
          </button>
          <p className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-100 text-sm font-bold text-blue-700 dark:border-gray-600 dark:bg-gray-700 dark:text-blue-300">
            {user?.name?.trim().split(/\s+/).map((element) => element.charAt(0).toUpperCase()).join("").slice(0, 2) || "U"}
          </p>
          <button
            onClick={logout}
            className="cursor-pointer rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 sm:px-4 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
          > 
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;