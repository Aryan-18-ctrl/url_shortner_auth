import { NavLink, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import axiosInstance from "../axiosInstance/axiosInstance";
import { toast } from "react-hot-toast";

const Register = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const formData = async (data) => {
    try {
      const response = await axiosInstance.post("/auth/register", data);
      toast.success(response.data?.message || "Registration successful!");
      navigate("/");
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/50 sm:p-8 dark:border-gray-700 dark:bg-gray-700 dark:shadow-black/20">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">Create Account</h1>
          <p className="mt-2 text-sm text-gray-500 sm:text-base dark:text-gray-300">Sign up to get started with URL Shortener</p>
        </div>

        <form onSubmit={handleSubmit(formData)} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Full Name</label>
            <input
              {...register("name", { required: "Name is required", minLength: { value: 3, message: "Minimum 3 characters" } })}
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Email Address</label>
            <input
              {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } })}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Password</label>
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Create a password"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white"
            />
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <button type="submit" className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <NavLink to="/" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">Sign In</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
