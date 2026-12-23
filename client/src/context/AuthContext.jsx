
import { createContext, useEffect, useState } from "react";
import axiosInstance from "../axiosInstance/axiosInstance";
import { toast } from "react-hot-toast";

export const MyContext = createContext();

let refreshPromise = null;

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState("");
  const [loading, setLoading] = useState(true);

  // Request + Response Interceptors
  useEffect(() => {
    const requestInterceptor = axiosInstance.interceptors.request.use(
      (config) => {
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,

      async (error) => {
        const originalRequest = error.config;

        if (
          error.response?.status === 401 &&
          !originalRequest?._retry &&
          !originalRequest?.url?.includes("/auth/refresh") &&
          !originalRequest?.url?.includes("/auth/logout")
        ) {
          originalRequest._retry = true;

          try {
            if (!refreshPromise) {
              refreshPromise = axiosInstance.post("/auth/refresh")
                .finally(() => {
                  refreshPromise = null;
                });
            }

            const response = await refreshPromise;

            const newAccessToken = response.data.accessToken;

            setAccessToken(newAccessToken);

            originalRequest.headers.Authorization =
              `Bearer ${newAccessToken}`;

            return axiosInstance(originalRequest);

          } catch (refreshError) {
            setAccessToken("");
            setUser(null);

            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.request.eject(requestInterceptor);
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [accessToken]);

  // Get User on Mount
  
  useEffect(() => {
    const getUser = async () => {
      try {
        
        const response = await axiosInstance.get("/auth/me");
        setUser(response.data.data);

      } catch (error) {
        setUser(null);
        console.log("Get user error:", error.message);

      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  // Logout
  async function logout() {
    try {
      await axiosInstance.post("/auth/logout");

      setUser(null);
      setAccessToken("");

      toast.success("Logged out successfully");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Error occurred while logging out"
      );
    }
  }

  return (
    <MyContext.Provider
      value={{
        user,
        setUser,
        accessToken,
        setAccessToken,
        loading,
        logout
      }}
    >
      {children}
    </MyContext.Provider>
  );
};
