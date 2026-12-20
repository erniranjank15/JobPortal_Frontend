import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllJobsThunk, deleteJobThunk } from "../features/job/jobThunk";
import { updateApplicationStatus, getApplicationsForJob } from "../API/applicationAPI";
import { getJobRecommendations } from "../API/recommendationAPI";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { confirmToast } from "../components/ConfirmToast";
import Footer from "../components/Footer";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";

function JobRow({ job, onDelete }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recLoading, setRecLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiFetched, setAiFetched] = useState(false);

  const toggleApplications = async () => {
    if (open) { setOpen(false); return; }
    setOpen(true);
    if (applications.length > 0 && aiFetched) return;
    setLoading(true);
    setError("");
    try {
      const res = await getApplicationsForJob(job._id);
      const data = res.data?.data ?? res.data ?? [];
      const apps = Array.isArray(data) ? data : [];
      setApplications(apps);

      setRecLoading(true);
      try {
        const recRes = await getJobRecommendations(job._id);
        const recData = recRes.data?.data ?? recRes.data ?? {};
        const recs = Array.isArray(recData.recommendations) ? recData.recommendations : [];

        const merged = apps.map(app => {
          const applicantId = typeof app.applicant === "object" ? app.applicant?._id : app.applicant;
          const rec = recs.find(r => String(r.applicantId) === String(applicantId));
          return { ...app, ai: rec };
        });
        setApplications(merged);
        setAiFetched(true);
      } catch (recErr) {
        console.error("AI recommendations failed:", recErr);
        toast.warning("AI recommendations unavailable.");
      }
    } catch (err) {
      setError(typeof err === "string" ? err : "Failed to load applications");
    } finally {
      setLoading(false);
      setRecLoading(false);
    }
  };

  const handleStatus = async (applicationId, status) => {
    try {
      await updateApplicationStatus(applicationId, status);
      setApplications(prev =>
        prev.map(app => app._id === applicationId ? { ...app, status } : app)
      );
      toast.success(`Applicant ${status}!`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const formatVerdict = (verdict) =>
    verdict?.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) || "N/A";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex flex-wrap justify-between items-start gap-3">
          <div className="min-w-0">
            <p className="font-bold text-gray-900">{job.title}</p>
            <p className="text-gray-500 text-sm">{job.company} · {job.location}</p>
            <p className="text-xs text-gray-400">{job.jobType}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigate(`/edit-job/${job._id}`)}
              className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-200 font-medium transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(job._id)}
              className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded hover:bg-red-100 font-medium transition-colors"
            >
              Delete
            </button>
            <button
              onClick={toggleApplications}
              className={`text-xs px-3 py-1.5 rounded hover:opacity-80 font-medium transition-colors ${open ? "bg-gray-900 text-white" : "bg-gray-900 text-white"}`}
            >
              {open ? "Hide" : "View Applications"}
            </button>
            {!aiFetched && (
              <button
                onClick={toggleApplications}
                className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 font-medium transition-colors"
              >
                {recLoading ? "AI..." : "Get AI Recommendations"}
              </button>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-gray-100 px-5 pb-5 pt-4 bg-gray-50">
          {loading || recLoading ? (
            <p className="text-sm text-gray-500 text-center py-6 animate-pulse">Loading applications & AI scores...</p>
          ) : error ? (
            <p className="text-sm text-red-500 text-center py-6">{error}</p>
          ) : applications.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No applications yet.</p>
          ) : (
            <>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {aiFetched ? "AI-ranked candidates" : "Applications"}
              </p>
              <div className="space-y-3">
                {applications.map((app) => {
                  const ai = app.ai;
                  return (
                    <div key={app._id} className="bg-white rounded-lg border border-gray-200 p-4 flex flex-wrap justify-between items-start gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2 mb-2">
                          <p className="font-bold text-gray-900 text-sm">{app.applicant?.name}</p>
                          {ai && (
                            <Badge
                              variant={
                                ai.verdict === "strong_match"
                                  ? "success"
                                  : ai.verdict === "partial_match"
                                    ? "default"
                                    : "danger"
                              }
                              size="sm"
                            >
                              {ai.matchScore}/100 · {formatVerdict(ai.verdict)}
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs mb-1">{app.applicant?.email}</p>
                        {ai && (
                          <>
                            <div className="mt-2">
                              <label className="text-xs text-gray-500 block mb-1">Match Score</label>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gray-900"
                                    style={{ width: `${Math.max(0, Math.min(100, ai.matchScore))}%` }}
                                  />
                                </div>
                                <span className="text-xs font-bold text-gray-900">{ai.matchScore}%</span>
                              </div>
                              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                {ai.reasoning}
                              </p>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              <span className="text-xs font-bold text-gray-700">Strengths:</span>
                              {(ai.strengths || []).map((s, i) => (
                                <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100 font-medium">
                                  {s}
                                </span>
                              ))}
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span className="text-xs font-bold text-gray-700">Gaps:</span>
                              {(ai.gaps || []).map((g, i) => (
                                <span key={i} className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-100 font-medium">
                                  {g}
                                </span>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {app.applicant?.resume ? (
                          <a
                            href={app.applicant.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded hover:bg-blue-700 transition-colors flex items-center gap-1 font-medium"
                          >
                            View Resume
                          </a>
                        ) : (
                          <button
                            onClick={() => toast.info("No resume uploaded by this applicant.")}
                            className="text-xs bg-gray-100 text-gray-400 px-2.5 py-1 rounded cursor-not-allowed"
                          >
                            No Resume
                          </button>
                        )}
                        <button
                          onClick={() => handleStatus(app._id, "shortlisted")}
                          className="text-xs bg-green-600 text-white px-2.5 py-1 rounded hover:bg-green-700 transition-colors font-medium"
                        >
                          ✓ Shortlist
                        </button>
                        <button
                          onClick={() => handleStatus(app._id, "rejected")}
                          className="text-xs bg-red-500 text-white px-2.5 py-1 rounded hover:bg-red-600 transition-colors font-medium"
                        >
                          ✗ Reject
                        </button>
                        {!ai && (
                          <span className="text-xs text-gray-400">No AI score</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function RecruiterDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { jobs, loading } = useSelector((state) => state.job);

  useEffect(() => { dispatch(getAllJobsThunk()); }, [dispatch]);

  const handleDelete = (id) => {
    confirmToast("Are you sure you want to delete this job?", () => {
      dispatch(deleteJobThunk(id));
      toast.success("Job deleted!");
    });
  };

  const recruiterJobs = jobs?.filter((job) => {
    const postedById =
      typeof job.postedBy === "object" ? job.postedBy?._id : job.postedBy;
    return postedById === user?._id;
  }) || [];

  const totalJobs = recruiterJobs.length;
  const totalApplications = recruiterJobs.reduce(
    (acc, job) => acc + (job.applicationCount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                Recruiter Dashboard
              </h1>
              <p className="text-gray-500">Manage your job postings and candidates</p>
            </div>
            <Link to="/post-job" className="flex items-center gap-2">
              <Button variant="primary" size="sm">
                + Post New Job
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Jobs Posted</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalJobs}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-lg">
                💼
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalApplications}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600 text-lg">
                📄
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Shortlisted</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {recruiterJobs.reduce((acc, job) => {
                    const apps = job.applications || [];
                    return acc + apps.filter((a) => a.status === "shortlisted").length;
                  }, 0)}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 text-lg">
                ✅
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">AI Evaluations</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">Available</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 text-lg">
                🤖
              </div>
            </div>
          </Card>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loading />
          </div>
        ) : recruiterJobs.length === 0 ? (
          <div className="flex justify-center py-20">
            <EmptyState
              icon="💼"
              title="No jobs posted yet"
              description="Create your first job posting to start receiving applications."
              action={
                <Button variant="primary" asChild>
                  <Link to="/post-job">Post a Job</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="space-y-6">
            {recruiterJobs.map((job) => (
              <JobRow key={job._id} job={job} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
