import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 767px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <Toaster
      position={isMobile ? "bottom-center" : "top-center"}
      containerStyle={{
        top: isMobile ? 12 : 90,
        bottom: isMobile
          ? "calc(24px + env(safe-area-inset-bottom, 0px))"
          : 16,
        left: isMobile ? 12 : "4%",
        right: isMobile ? 12 : "4%",
        zIndex: 9999,
      }}
      toastOptions={{
        style: {
          background: "#1a1717",
          color: "#fff",
          borderRadius: "16px",
          fontSize: "14px",
          padding: "16px",
        },
        success: {
          iconTheme: {
            primary: "#22c55e",
            secondary: "#fff",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#fff",
          },
        },
      }}
    />
  );
};

export default ToastProvider;