import { useEffect, useState } from "react";
import Input from "../components/Input";
import axiosInstance from "../axiosInstance/axiosInstance";
import Display from "../components/Display";
import UrlCard from "../components/UrlCard";

const DashBoard = () => {
  const [longUrl, setLongUrl] = useState("");
  const [code, setCode] = useState("");
  const [allUrls, setAllUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getAllUrls() {
    try {
      const response = await axiosInstance.get("/getAll");
      setAllUrls(response.data.urls);
    } catch (error) {
      console.log(error);
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axiosInstance.post("/url", { longUrl });
      setCode(response.data.data.code);
      await getAllUrls();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setLongUrl("");
    }
  }

  function onChange(e) {
    setLongUrl(e.target.value);
  }

  useEffect(() => {
    getAllUrls();
    const handleFocus = () => getAllUrls();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  return (
    <div className="min-h-dvh bg-gray-50 px-4 pb-8 pt-24 transition-colors sm:px-6 lg:px-8 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8 dark:border-gray-700 dark:bg-gray-700/60">
          <div className="mb-6">
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">URL Shortener</p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">Create a short link</h1>
          </div>
          <Input longUrl={longUrl} setLongUrl={setLongUrl} onChange={onChange} onSubmit={onSubmit} loading={loading} />
          <Display code={code} />
        </section>

        <section className="mt-6">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Your links</p>
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">Shortened URLs</h2>
            </div>
            <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm font-semibold text-gray-600 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300">
              {allUrls.length}
            </span>
          </div>

          {allUrls.length > 0 ? (
            <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
              {allUrls.map((elem) => <UrlCard key={elem._id} elem={elem} />)}
            </div>
          ) : (
            <div className="flex min-h-48 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white text-sm text-gray-500 dark:border-gray-600 dark:bg-gray-700/50 dark:text-gray-400">
              No shortened URLs yet
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default DashBoard;
