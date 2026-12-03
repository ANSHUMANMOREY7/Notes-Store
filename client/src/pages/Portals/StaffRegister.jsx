import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import Button from "../../components/Buttons/Button";
import { toast } from "react-hot-toast";
import { UserRoundPlus, Clock } from "lucide-react";
import useOtpTimer from "../../components/hooks/useOtpTimer";
import AnimatedIcon from "../../components/Icons/AnimatedIcon";
import PageCard from "../../components/Cards/PageCard";
const API_URL = import.meta.env.VITE_API_URL;

const StaffRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const {timeLeft,formattedTime,isExpired,startTimer,resetTimer,} = useOtpTimer();

  const navigate = useNavigate();

const handleSendOtp = async () => {
  if (loading) return;

    if (!name.trim() || !email.trim()) {
      return toast.error("Please enter your name and email");
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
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
toast.success(data.message);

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
      return toast.error("Please enter a valid 6-digit OTP");
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            otp: otp.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      toast.success(data.message || "Registration successful!");

      navigate("/admin-login");

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>

      <PageHeader
        title="Staff Registration"
        description="Create your staff account to securely manage study materials."
      />

      {/* Registration Card */}
      <PageCard variant="auth">

<AnimatedIcon
  icon={UserRoundPlus}
  size={49}
  strokeWidth={1.5}
  className="text-purple-300 self-center"
/>
        <h2 className="text-2xl font-bold text-center">
          Create Staff Account
        </h2>

        <div className="flex flex-col gap-2 w-full">
{/* Name */}
<input
  type="text"
  placeholder="Enter full name"
  className="auth-input"
  value={name}
  disabled={otpSent || loading}
  onChange={(e) => setName(e.target.value)}
/>

{/* Email */}
<input
  type="email"
  placeholder="Enter approved email"
  className="auth-input"
  value={email}
  disabled={otpSent || loading}
  onChange={(e) => setEmail(e.target.value)}
/>

{/* OTP */}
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
  disabled={!otpSent || loading || isExpired}
  onChange={(e) =>
    setOtp(e.target.value.replace(/\D/g, ""))
  }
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
          : "Verify & Register"
  }
  onClick={
    loading
      ? () => {}
      : !otpSent || isExpired
        ? handleSendOtp
        : handleVerifyOtp
  }
  disabled={loading}
  className="full-width auth-cta"
/>
{/* Change Registration Details */}
{otpSent && (
  <Button
    label="Change Details"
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
          {/* Registration Approval Notice */}
          {!otpSent && (
            <p className="text-xs text-gray-400 text-center leading-relaxed mt-2">
              Only faculty email addresses approved by the Super Admin
              can be registered. To request approval, submit your faculty
              email address through the{" "}
              <Link
                to="/contact"
                className="text-purple-300 hover:text-white underline transition-colors"
              >
                Contact Us
              </Link>{" "}
              page.
            </p>
          )}

        </div>
      </PageCard>
    </PageLayout>
  );
};

export default StaffRegister;
