import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile, changeUserPassword, updateUserResume, deleteUserById } from "../features/auth/authThunk";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { confirmToast } from "../components/ConfirmToast";
import Footer from "../components/Footer";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading } = useSelector((state) => state.auth);

  const [profileForm, setProfileForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [passwordForm, setPasswordForm] = useState({ oldPassword: "", newPassword: "" });
  const [resume, setResume] = useState(null);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateUserProfile(profileForm));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Profile updated!");
      setProfileForm({ name: user?.name || "", email: user?.email || "" });
    } else toast.error(res.payload || "Update failed");
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const res = await dispatch(changeUserPassword(passwordForm));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Password changed!");
      setPasswordForm({ oldPassword: "", newPassword: "" });
    } else toast.error(res.payload || "Failed to change password");
  };

  const handleResumeUpdate = async (e) => {
    e.preventDefault();
    if (!resume) return;
    const formData = new FormData();
    formData.append("resume", resume);
    const res = await dispatch(updateUserResume(formData));
    if (res.meta.requestStatus === "fulfilled") toast.success("Resume updated!");
    else toast.error(res.payload || "Resume update failed");
  };

  const handleDelete = () => {
    confirmToast("Are you sure you want to delete your account? This cannot be undone.", async () => {
      const res = await dispatch(deleteUserById(user._id));
      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Account deleted");
        navigate("/login");
      } else toast.error(res.payload || "Delete failed");
    });
  };

  const roleVariant = user?.role === "recruiter" ? "info" : "default";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <Badge variant={roleVariant} size="sm">{user?.role}</Badge>
      </div>

      {/* Profile Card */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-900 text-white flex items-center justify-center text-2xl font-bold shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 truncate">{user?.name}</p>
            <p className="text-gray-500 text-sm truncate">{user?.email}</p>
            {user?.resume && (
              <a href={user.resume} target="_blank" rel="noopener noreferrer"
                className="mt-2 text-sm text-gray-900 hover:underline inline-flex items-center gap-1">
                View Resume →
              </a>
            )}
          </div>
        </div>

        <form onSubmit={handleProfileUpdate} className="space-y-3 mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">Edit Profile</h3>
          <Input
            label="Full Name"
            value={profileForm.name}
            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            required
          />
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </form>

        {/* Change Password */}
        <form onSubmit={handlePasswordChange} className="space-y-3 mb-6 border-t border-gray-100 pt-6">
          <h3 className="font-semibold text-gray-700 mb-3">Change Password</h3>
          <Input
            label="Current Password"
            type="password"
            value={passwordForm.oldPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
            required
          />
          <Input
            label="New Password (min 10 chars)"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            required
          />
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </form>
      </Card>

      {/* Update Resume */}
      {user?.role === "applicant" && (
        <Card className="p-6">
          <form onSubmit={handleResumeUpdate} className="space-y-3">
            <h3 className="font-semibold text-gray-700 mb-3">Update Resume</h3>
            <p className="text-sm text-gray-500 mb-3">
              Upload a PDF resume to enable AI-powered job matching.
            </p>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              className="w-full text-sm text-gray-500 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              required
            />
            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading ? "Uploading..." : "Upload Resume"}
            </Button>
          </form>
        </Card>
      )}

      {/* Danger Zone */}
      <Card className="p-6 border border-red-100">
        <h3 className="font-semibold text-red-600 mb-2">Danger Zone</h3>
        <p className="text-gray-500 text-sm mb-4">Deleting your account is permanent and cannot be undone.</p>
        <Button onClick={handleDelete} variant="danger" className="w-full sm:w-auto">
          Delete Account
        </Button>
      </Card>
    </div>
  );
}
