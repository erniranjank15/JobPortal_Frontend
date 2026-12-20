import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllJobsThunk, searchJobThunk } from "../features/job/jobThunk";
import JobCard from "../components/JobCard";
import Loading from "../components/Loading";
import Footer from "../components/Footer";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export default function Jobs() {
  const dispatch = useDispatch();
  const { jobs, loading, error } = useSelector((state) => state.job);
  const [keyword, setKeyword] = useState("");
  const [jobType, setJobType] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    dispatch(getAllJobsThunk());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = keyword.trim() || "";
    if (query) dispatch(searchJobThunk(query));
    else dispatch(getAllJobsThunk());
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesType = !jobType || job.jobType === jobType;
    const matchesLocation =
      !location || job.location?.toLowerCase().includes(location.toLowerCase());
    return matchesType && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Next Opportunity</h1>
          <p className="text-gray-500">
            {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} available
          </p>
        </div>

        {/* Search & Filters */}
        <Card className="p-6 mb-8 shadow-sm">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="col-span-1 md:col-span-2">
              <Input
                id="search"
                label="Search by title, company, or location"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. React Developer, New York"
              />
            </div>
            <div>
              <label className="form-label">Job Type</label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="input w-full"
              >
                <option value="">All Types</option>
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Location</label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Remote..."
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Search Jobs
              </Button>
            </div>
          </form>
          {keyword || jobType || location ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setKeyword("");
                setJobType("");
                setLocation("");
                dispatch(getAllJobsThunk());
              }}
            >
              Clear Filters
            </Button>
          ) : null}
        </Card>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loading />
          </div>
        ) : error ? (
          <div className="flex justify-center py-20">
            <Card className="p-8 text-center max-w-md mx-auto">
              <span className="text-4xl mb-3">⚠</span>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Something went wrong</h3>
              <p className="text-gray-500 text-sm mb-6">{error}</p>
              <Button onClick={() => dispatch(getAllJobsThunk())}>Try Again</Button>
            </Card>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="flex justify-center py-20">
            <EmptyState
              icon="🔍"
              title="No jobs found"
              description="Try adjusting your search or filters"
              action={
                <Button onClick={() => {
                  setKeyword("");
                  setJobType("");
                  setLocation("");
                  dispatch(getAllJobsThunk());
                }}>
                  Reset Filters
                </Button>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
