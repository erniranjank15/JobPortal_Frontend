import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPasswordUser } from "../features/auth/authThunk";
import { clearForgotPasswordError } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { forgotPasswordLoading, forgotPasswordError } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearForgotPasswordError());
    const res = await dispatch(forgotPasswordUser(email));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("If the email exists, a password reset link has been sent");
      navigate("/login");
    } else {
      toast.error(res.payload || "Failed to send reset email");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50">
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="p-8 w-full max-w-md shadow-lg">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Forgot Password</h2>
            <p className="text-gray-500 text-sm mt-2">
              Enter your email and we'll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {forgotPasswordError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100">
                <p className="text-red-600 text-sm">{forgotPasswordError}</p>
              </div>
            )}
            <Button
              type="submit"
              disabled={forgotPasswordLoading}
              className="w-full py-3"
            >
              {forgotPasswordLoading ? "Sending..." : "Send Reset Link"}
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
