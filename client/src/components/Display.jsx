
import React from "react";
import { toast } from "react-hot-toast";

const Display = ({ code }) => {

  const apiUrl = (import.meta.env.VITE_BASE_API_URL || "http://localhost:3000/api").replace(/\/api\/?$/, "");
  const shortUrl = `${apiUrl}/api/url/${code}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      toast.success("URL copied successfully!");
    } catch (error) {
      toast.error("Failed to copy URL");
      console.log(error);
    }
  };

  return (
    <div className="w-full">
      {code && (
        <div className="mt-5 w-full rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-gray-600 dark:bg-gray-800">

          <h2 className="mb-3 text-base font-semibold text-gray-800 sm:text-lg dark:text-gray-100">
            Your Short URL
          </h2>

          <div className="flex flex-col gap-2 sm:flex-row">

            <input
              type="text"
              value={shortUrl}
              readOnly
              className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
            />

            <button
              onClick={handleCopy}
              className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Copy
            </button>

            <a
  href={shortUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block rounded-lg bg-gray-900 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-gray-950 dark:bg-blue-600 dark:hover:bg-blue-700"
>
  Visit
</a>

          </div>
        </div>
      )}
    </div>
  );
};

export default Display;
