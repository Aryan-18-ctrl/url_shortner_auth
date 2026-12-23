import { Link } from "react-router";
import { useForm } from "react-hook-form";
import axiosInstance from "../axiosInstance/axiosInstance";
import toast from "react-hot-toast";
import { useContext } from "react";
import { MyContext } from "../context/AuthContext";

const Login = () => {
  const { setUser, setAccessToken } = useContext(MyContext);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const apiUrl = import.meta.env.VITE_BASE_API_URL || "http://localhost:3000/api";

  const formData = async (data) => {
    try {
      const response = await axiosInstance.post("/auth/login", data);
      toast.success(response.data.message);
      setUser(response.data.data);
      setAccessToken(response.data.accessToken);
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/50 sm:p-8 dark:border-gray-700 dark:bg-gray-700 dark:shadow-black/20">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-500 sm:text-base dark:text-gray-300">Sign in to your URL Shortener account</p>
        </div>

        <form onSubmit={handleSubmit(formData)} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" }
              })}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" }
              })}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white"
            />
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <button type="submit" className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
            Sign In
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300 dark:border-gray-500"></div>
          <span className="px-4 text-sm text-gray-500 dark:text-gray-300">OR</span>
          <div className="flex-1 border-t border-gray-300 dark:border-gray-500"></div>
        </div>

       <button
  onClick={() => {
    window.location.href = `${apiUrl}/auth/google`;
  }}
  type="button"
  className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white py-3 transition hover:bg-gray-50 dark:border-gray-500 dark:bg-gray-800 dark:hover:bg-gray-600"
>
  <img
    src="https://www.svgrepo.com/show/475656/google-color.svg"
    alt="Google"
    className="h-5 w-5"
  />
  <span className="font-medium text-gray-700 dark:text-gray-100">
    Continue with Google
  </span>
</button>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-300">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="cursor-pointer font-semibold text-blue-600 hover:underline dark:text-blue-400">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
