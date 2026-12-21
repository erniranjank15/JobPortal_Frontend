import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getJobByIdThunk } from "../features/job/jobThunk";
import { applyForJobThunk } from "../features/application/applnThunk";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function JobDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { jobDetails, loading } = useSelector((state) => state.job);
  const { user } = useSelector((state) => state.auth);
  const { loading: applying } = useSelector((state) => state.application);
  const [applied, setApplied] = useState(false);

  useEffect(() => { dispatch(getJobByIdThunk(id)); }, [id]);

  const handleApply = async () => {
    const res = await dispatch(applyForJobThunk({ jobId: id, applicationData: {} }));
    if (res.meta.requestStatus === "fulfilled") {
      setApplied(true);
      toast.success("Application submitted successfully!");
    } else {
      toast.error(res.payload || "Failed to apply");
    }
  };

  const skills = Array.isArray(jobDetails?.skills)
    ? jobDetails.skills
    : typeof jobDetails?.skills === "string"
      ? jobDetails.skills.split(",").map((s) => s.trim())
      : [];

  if (loading) return <Loading />;
  if (!jobDetails) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="p-10 text-center max-w-md mx-auto">
        <span className="text-6xl mb-4">⚠</span>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Job not found</h3>
        <p className="text-gray-500 text-sm mb-6">The job you're looking for doesn't exist.</p>
        <Link to="/jobs" className="btn-secondary">
          Browse Jobs
        </Link>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <nav className="flex items-center gap-2 mb-6">
          <Link to="/jobs" className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
            <span>←</span> Back to jobs
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Job Info Column */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <Badge variant="info" size="sm">{jobDetails.jobType}</Badge>
                  <Badge variant="secondary" size="sm">
                    {jobDetails.salary || "Salary not disclosed"}
                  </Badge>
                </div>
                <div className="ml-auto text-right hidden sm:block">
                  <p className="text-sm text-gray-500">Posted by</p>
                  <p className="font-semibold text-gray-900">{jobDetails.company}</p>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobDetails.title}</h1>
              <p className="text-gray-500 text-sm mb-6 flex items-center gap-2">
                <span>📍</span> {jobDetails.location}
              </p>

              <div className="mb-6 border-t border-gray-100 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Job Description</h3>
                <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
                  {(jobDetails.description || "").split("\n").map((para, i) => (
                    <p key={i} className="mb-4">{para}</p>
                  ))}
                </div>
              </div>

              <div className="mb-6 border-t border-gray-100 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <Badge key={i} variant="primary" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Apply Column */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-6 sticky top-24">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">Ready to apply?</h3>
                <p className="text-blue-700 text-sm">
                  Submit your application with your uploaded resume in one click.
                </p>
              </div>

              {user?.role === "applicant" ? (
                <>
                  {!applied ? (
                    <Button
                      onClick={handleApply}
                      disabled={applying}
                      className="w-full btn-primary py-3 text-base mb-4"
                    >
                      {applying ? (
                        <>
                          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l5-2.649z" />
                          </svg>
                          Applying...
                        </>
                      ) : "Apply Now"}
                    </Button>
                  ) : (
                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 text-center">
                      <span className="text-green-600 text-2xl mb-2">✓</span>
                      <h4 className="font-semibold text-green-900 mb-1">Application Submitted</h4>
                      <p className="text-green-700 text-sm">You've applied for this position.</p>
                    </div>
                  )}
                  {!user && (
                    <div className="pt-6 border-t border-gray-100">
                      <p className="text-sm text-gray-500 mb-3">
                        <Link to="/login" className="text-gray-900 font-medium hover:underline">Login</Link>
                        to apply for this job.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-gray-100 border border-gray-200 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-2">
                    {user?.role === "recruiter" ? "As a recruiter, you cannot apply to jobs." : "Please sign in as an applicant to apply."}
                  </p>
                  {user?.role === "recruiter" && (
                    <Link to="/recruiterdashboard" className="text-xs font-medium text-blue-600 hover:underline">
                      View your dashboard
                    </Link>
                  )}
                </div>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Company Overview</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {jobDetails.company} is hiring for this position. Visit their page to learn more about the team and culture.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                  {jobDetails.company.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{jobDetails.company}</p>
                  <p className="text-xs text-gray-500">Job Poster</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
