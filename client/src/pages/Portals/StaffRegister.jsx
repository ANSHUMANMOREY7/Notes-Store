import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import Button from "../../components/Buttons/Button";
import { toast } from "react-hot-toast";
import { UserRoundPlus } from "lucide-react";
import AnimatedIcon from "../../components/Icons/AnimatedIcon";
import PageCard from "../../components/Cards/PageCard";
const API_URL = import.meta.env.VITE_API_URL;

const StaffRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOtp = async () => {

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

      toast.success(data.message);
      setOtpSent(true);

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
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
            onChange={(e) => setName(e.target.value)}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Enter approved email"
className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* OTP - shown after requesting registration */}
          {otpSent && (
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
className="auth-input"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
            />
          )}


          <Button
            label={
              loading
                ? "Please wait..."
                : otpSent
                  ? "Verify & Register"
                  : "Send OTP"
            }
            onClick={otpSent ? handleVerifyOtp : handleSendOtp}
            disabled={loading}
            className="full-width auth-cta"
          />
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
