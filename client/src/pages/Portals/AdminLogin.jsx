import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import Button from "../../components/Buttons/Button";
import { toast } from 'react-hot-toast';
import { ShieldCheck, Clock } from "lucide-react";
import useOtpTimer from "../../components/hooks/useOtpTimer";
import PageCard from "../../components/Cards/PageCard";
import AnimatedIcon from "../../components/Icons/AnimatedIcon";

const API_URL = import.meta.env.VITE_API_URL;

const AdminLogin = () => {

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const {timeLeft,formattedTime,isExpired,startTimer,resetTimer,} = useOtpTimer();
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (token) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);


  const handleSendOtp = async () => {
    if (loading) return;
    if (!email.trim()) {
      return toast.error("Please enter your email");
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/request-login-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }

startTimer(data.expiresAt, data.serverTime);
setOtp("");
setOtpSent(true);
toast.success("OTP sent to your email!");

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };


  const handleVerifyOtp = async () => {
    if (loading) return;

if (isExpired) {
  return toast.error("OTP expired. Request a new OTP");
}
    if (!/^\d{6}$/.test(otp)) {
      return toast.error("Enter a valid 6-digit OTP");
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/verify-login-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid OTP");
      }

// Store JWT and staff details after successful verification
sessionStorage.setItem("adminToken", data.token);
sessionStorage.setItem("staffDetails", JSON.stringify(data.staff));

toast.success(`Welcome back, ${data.staff.name} !`);
navigate("/admin", { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>

      <PageHeader
        title="Admin Portal"
        description="Sign in to securely upload, organize, and manage study materials."
      />

      {/* Admin Login Card */}
     <PageCard variant="auth">

<AnimatedIcon
  icon={ShieldCheck}
  size={49}
  strokeWidth={1.5}
  className="text-purple-300 self-center"
/>
        <h2 className="text-2xl font-bold text-center">
          Admin Login
        </h2>

        <div className="flex flex-col gap-2 w-full">

          <input
            type="email"
            placeholder="Enter registered email"
            className="auth-input"
            value={email}
            disabled={otpSent || loading}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !otpSent && !loading) {
                handleSendOtp();
              }
            }}
          />


{/* OTP Input */}
<input
  type="text"
  inputMode="numeric"
  maxLength={6}
  placeholder="Enter 6-digit OTP"
  className={`auth-input ${
    !otpSent || isExpired
      ? "opacity-40 cursor-not-allowed"
      : "opacity-100"
  }`}
  value={otp}
  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
  disabled={!otpSent || loading || isExpired}
/>

{/* OTP Countdown Timer */}
<div
 className={`flex items-center justify-center gap-2 text-sm h-5 shrink-0 -mb-2 ${
    !otpSent
      ? "invisible"
      : timeLeft <= 10
        ? "text-red-400"
        : "text-purple-300"
  }`}
>
  <Clock size={16} className="shrink-0" />

  {isExpired ? (
    <span>OTP expired. Request a new OTP.</span>
  ) : (
    <span>
      OTP expires in{" "}
      <span className="font-semibold tabular-nums">
        {formattedTime}
      </span>
    </span>
  )}
</div>
<Button
  label={
    loading
      ? "Please wait..."
      : !otpSent
        ? "Send OTP"
        : isExpired
          ? "Resend OTP"
          : "Verify & Login"
  }
  onClick={
    !otpSent || isExpired
      ? handleSendOtp
      : handleVerifyOtp
  }
  disabled={loading}
  className="full-width auth-cta"
/>

          <p className="text-center text-sm text-gray-400 mt-1">
            New faculty member?{" "}
            <span
              onClick={() => navigate("/staff-register")}
              className="text-white hover:text-purple-300 cursor-pointer font-semibold transition-colors"
            >
              Register here
            </span>
          </p>

{otpSent && (
  <Button
    label="Change Email"
    variant="text"
    disabled={loading}
    onClick={() => {
      if (loading) return;

      setOtpSent(false);
      setOtp("");
      resetTimer();
    }}
  />
)}

        </div>

      </PageCard>
    </PageLayout>
  );
};

export default AdminLogin;