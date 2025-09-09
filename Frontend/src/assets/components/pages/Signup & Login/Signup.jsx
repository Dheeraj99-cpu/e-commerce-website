// src/pages/Signup.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");

  // ✅ email saved specifically for OTP flow
  const [otpEmail, setOtpEmail] = useState("");

  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // === Handle Signup ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      const res = await axios.post(
        "http://localhost:3000/api/auth/signup",
        payload
      );

      setSuccess(res.data?.message || "Signup successful! Please verify OTP.");

      // ✅ keep email for OTP verify/resend
      setOtpEmail(res.data?.email || form.email);

      setOtpStep(true);
      setForm({ name: "", email: "", password: "", confirmPassword: "" });

      // Start countdown after OTP sent
      setCountdown(60);
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // === Handle OTP Verification ===
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!otp) {
      setError("Please enter the OTP sent to your email");
      return;
    }

    if (!otpEmail) {
      setError("Missing email for verification. Please restart signup.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:3000/api/auth/verify-otp",
        { email: otpEmail, otp }
      );

      setSuccess(res.data?.message || "Account verified successfully!");
      setOtp("");
      setOtpEmail("");
      setOtpStep(false);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // === Handle Resend OTP ===
  const handleResendOtp = async () => {
    setError("");
    setSuccess("");

    if (!otpEmail) {
      setError("Missing email to resend OTP. Please restart signup.");
      return;
    }

    try {
      setResendLoading(true);
      const res = await axios.post(
        "http://localhost:3000/api/auth/resend-otp",
        { email: otpEmail }
      );
      setSuccess(res.data?.message || "OTP resent successfully!");
      setCountdown(60); // restart 60s countdown
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend OTP.");
    } finally {
      setResendLoading(false);
    }
  };

  // === Countdown Effect ===
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 mt-17">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          {otpStep ? "Verify OTP" : "Create an Account"}
        </h2>

        {error && <p className="text-red-600 text-center">{error}</p>}
        {success && <p className="text-green-600 text-center">{success}</p>}

        {/* Signup Form */}
        {!otpStep ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        ) : (
          // OTP Verification Form
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            {otpEmail && (
              <p className="text-sm text-gray-600 text-center">
                We sent an OTP to <span className="font-medium">{otpEmail}</span>
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                className="w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-green-500"
                placeholder="6-digit code"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            {/* Resend OTP with countdown */}
            <p className="text-center text-sm text-gray-600">
              Didn’t receive OTP?{" "}
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendLoading || countdown > 0}
                className="text-blue-600 hover:underline disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                {resendLoading
                  ? "Resending..."
                  : countdown > 0
                  ? `Resend in ${countdown}s`
                  : "Resend OTP"}
              </button>
            </p>
          </form>
        )}

        {!otpStep && (
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              Login
            </a>
          </p>
        )}
      </div>
    </div>
  );
};

export default Signup;

