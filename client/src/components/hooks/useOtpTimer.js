import { useState, useEffect } from "react";

const useOtpTimer = () => {
  const [deadline, setDeadline] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  const startTimer = (expiresAt, serverTime) => {
    const remaining = Math.max(0, expiresAt - serverTime);

    setDeadline(Date.now() + remaining);
    setTimeLeft(Math.ceil(remaining / 1000));
  };

  const resetTimer = () => {
    setDeadline(null);
    setTimeLeft(0);
  };

  useEffect(() => {
    if (deadline === null) return;

    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining === 0) {
        clearInterval(interval);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [deadline]);

  const formattedTime = `${String(
    Math.floor(timeLeft / 60)
  ).padStart(2, "0")}:${String(
    timeLeft % 60
  ).padStart(2, "0")}`;

  const isExpired = deadline !== null && timeLeft === 0;

  return {
    timeLeft,
    formattedTime,
    isExpired,
    startTimer,
    resetTimer,
  };
};

export default useOtpTimer;