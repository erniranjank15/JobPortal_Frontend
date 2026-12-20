import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyApplicationsThunk } from "../features/application/applnThunk";
import { fetchCurrentUser } from "../features/auth/authThunk";
import Loading from "../components/Loading";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { applications, loading, error } = useSelector((state) => state.application);

  useEffect(() => {
    dispatch(fetchCurrentUser());
    dispatch(getMyApplicationsThunk());
  }, [dispatch]);

  const total = applications?.length || 0;
  const shortlisted = applications?.filter((a) => a.status === "shortlisted").length || 0;
  const rejected = applications?.filter((a) => a.status === "rejected").length || 0;
  const pending = applications?.filter((a) => a.status === "pending").length || 0;

  const stats = [
    { label: "Total Applications", value: total, color: "text-gray-900", icon: "📄" },
    { label: "Shortlisted", value: shortlisted, color: "text-green-600", icon: "✅" },
    { label: "Pending", value: pending, color: "text-yellow-600", icon: "⏳" },
    { label: "Rejected", value: rejected, color: "text-red-600", icon: "❌" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">My Dashboard</h1>
              <p className="text-gray-500">Track your job applications</p>
            </div>
            <Button variant="primary" size="sm" asChild>
              <Link to="/jobs">Browse Jobs →</Link>
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg">
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Applications */}
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold text-gray-900">My Applications</h2>
          <span className="text-sm text-gray-500">{total} application{total !== 1 ? "s" : ""}</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loading />
          </div>
        ) : error ? (
          <div className="flex justify-center py-20">
            <Card className="p-8 text-center max-w-md mx-auto">
              <span className="text-4xl mb-3">⚠</span>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to load applications</h3>
              <p className="text-gray-500 text-sm mb-6">{error}</p>
              <Button onClick={() => dispatch(getMyApplicationsThunk())}>Try Again</Button>
            </Card>
          </div>
        ) : applications?.length === 0 ? (
          <div className="flex justify-center py-20">
            <EmptyState
              icon="📭"
              title="No applications yet"
              description="You haven't applied to any jobs yet. Start browsing opportunities."
              action={
                <Button variant="primary" asChild>
                  <Link to="/jobs">Browse Jobs</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <Card key={app._id} className="p-4 hover:shadow-md transition-shadow group">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-gray-900 truncate">{app.job?.title || "Job"}</p>
                      <Badge
                        variant={
                          app.status === "shortlisted"
                            ? "success"
                            : app.status === "rejected"
                              ? "danger"
                              : "default"
                        }
                        size="sm"
                      >
                        {app.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-1">
                      {app.job?.company} · {app.job?.location}
                    </p>
                    <p className="text-xs text-gray-400">
                      Applied {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    {app.applicant?.resume && (
                      <a
                        href={app.applicant.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-600 hover:text-gray-900 underline whitespace-nowrap mb-1 block"
                      >
                        View Resume
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
