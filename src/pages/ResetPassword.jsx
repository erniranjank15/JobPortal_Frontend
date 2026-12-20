import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetPasswordUser } from "../features/auth/authThunk";
import { clearResetPasswordError } from "../features/auth/authSlice";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export default function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useParams();
  const { resetPasswordLoading, resetPasswordError } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const tokenValid = !!token;

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearResetPasswordError());

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (form.password.length < 10) {
      toast.error("Password must be at least 10 characters long");
      return;
    }

    const res = await dispatch(resetPasswordUser({ token, passwordData: form }));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Password has been reset successfully");
      navigate("/login");
    } else {
      toast.error(res.payload || "Failed to reset password");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (!tokenValid) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-gray-50">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="p-10 w-full max-w-md text-center shadow-lg">
            <span className="text-6xl mb-4">⚠</span>
            <h2 className="text-2xl font-bold text-gray-900">Invalid Reset Link</h2>
            <p className="text-gray-500 text-sm mt-4">
              This password reset link is invalid or has expired.
            </p>
            <Link to="/forgot-password" className="text-gray-900 font-medium hover:underline mt-4 inline-block">
              Request a new reset link
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50">
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="p-8 w-full max-w-md shadow-lg">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
            <p className="text-gray-500 text-sm mt-2">
              Enter your new password below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="New Password"
              type="password"
              placeholder="•••••••••• (min 10 chars)"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••••"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            {resetPasswordError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100">
                <p className="text-red-600 text-sm">{resetPasswordError}</p>
              </div>
            )}
            <Button
              type="submit"
              disabled={resetPasswordLoading}
              className="w-full py-3"
            >
              {resetPasswordLoading ? "Resetting..." : "Reset Password"}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Remember your password?{" "}
              <Link to="/login" className="text-gray-900 font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
