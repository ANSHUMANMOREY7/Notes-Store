import { useState, useEffect } from "react";
import { Toaster, useToaster, useToasterStore } from "react-hot-toast";

const ToastProvider = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 767px)").matches
  );
  const { pausedAt } = useToasterStore();
  const { handlers } = useToaster();
  const { endPause } = handlers;

  useEffect(() => {
    if (isMobile && pausedAt !== undefined) {
      endPause();
    }
  }, [isMobile, pausedAt, endPause]);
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
  position="top-center"
  containerClassName="toast-container"
      containerStyle={{
top: isMobile
  ? "var(--mobile-toast-top)"
  : 90,

        bottom: isMobile
          ? "calc(16px + env(safe-area-inset-bottom, 0px))"
          : 16,

        left: isMobile
          ? "max(16px, env(safe-area-inset-left, 0px))"
          : "4%",

        right: isMobile
          ? "max(16px, env(safe-area-inset-right, 0px))"
          : "4%",

        zIndex: 10000,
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