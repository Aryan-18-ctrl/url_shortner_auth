
import React from "react";

const Input = ({  longUrl ,onChange, onSubmit, loading = false }) => {
  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row"
    >
      <input
        type="url"
        value={longUrl}
        onChange={onChange}
        placeholder="Enter your long URL..."
        required
        className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:shrink-0"
      >
        {loading ? "Shortening..." : "Short URL"}
      </button>
    </form>
  );
};

export default Input;
