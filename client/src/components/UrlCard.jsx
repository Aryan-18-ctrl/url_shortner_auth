import { toast } from "react-hot-toast";

const UrlCard = ({ elem }) => {

  const apiUrl = (import.meta.env.VITE_BASE_API_URL || "http://localhost:3000/api").replace(/\/api\/?$/, "")
  ;
  const shortUrl = `${apiUrl}/api/url/${elem.shortCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      toast.success("URL copied!");
    } catch (error) {
      toast.error("Failed to copy URL");
      console.log(error);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-700/60">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-800 dark:text-gray-100">{elem.longUrl}</p>
          <p className="mt-1 truncate text-xs text-blue-600 dark:text-blue-400">{shortUrl}</p>
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-start">
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800">
            <span className="text-gray-500 dark:text-gray-400">Clicks: </span>
            <span className="font-semibold text-gray-900 dark:text-white">{elem.clickCount}</span>
          </div>
          <button
            onClick={handleCopy}
            className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Copy
          </button>
          <button
            onClick={() => window.open(shortUrl, "_blank")}
            className="cursor-pointer rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-950 dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            Visit
          </button>
        </div>
      </div>
    </div>
  );
};

export default UrlCard;
