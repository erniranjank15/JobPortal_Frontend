import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getAllJobsThunk } from "../features/job/jobThunk";
import { useEffect } from "react";
import JobCard from "../components/JobCard";
import Loading from "../components/Loading";
import Footer from "../components/Footer";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function Home() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { jobs, loading } = useSelector((state) => state.job);

  useEffect(() => {
    dispatch(getAllJobsThunk());
  }, [dispatch]);

  const stats = [
    { value: "10k+", label: "Active Jobs" },
    { value: "500+", label: "Top Companies" },
    { value: "50k+", label: "Candidates Hired" },
    { value: "24/7", label: "Support" },
  ];

  const features = [
    { icon: "🔍", title: "Smart Search", desc: "Find jobs by title, company, location, or skills" },
    { icon: "🤖", title: "AI Recommendations", desc: "Get AI-powered candidate matching for recruiters" },
    { icon: "📄", title: "Easy Apply", desc: "Apply with your uploaded resume in one click" },
    { icon: "📊", title: "Track Status", desc: "Monitor your application status in real time" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative bg-gray-900 text-white py-16 md:py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative max-w-5xl mx-auto text-center z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-medium uppercase tracking-wider mb-6">
            🚀 Hiring Platform
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Your <span className="text-blue-400">Dream Job</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connecting talented professionals with top companies. Apply in one click with your uploaded resume.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/jobs" className={user ? "btn-primary px-8 py-3 text-base" : "btn-secondary px-8 py-3 text-base"}>
              Browse Jobs
            </Link>
            {!user && (
              <Link to="/register" className="btn-primary px-8 py-3 text-base">
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-gray-200 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose Us?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Everything you need to hire or get hired, in one place.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg mb-4">
                  {icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      {!loading && jobs?.length > 0 && (
        <div className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-between items-end mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Featured Jobs</h2>
                <p className="text-gray-500 mt-1">Explore latest opportunities</p>
              </div>
              <Link to="/jobs" className="text-sm font-medium text-gray-900 hover:text-gray-600">
                View all jobs →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {jobs.slice(0, 6).map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
