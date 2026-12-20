import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getJobByIdThunk, updateJobThunk, deleteJobThunk } from "../features/job/jobThunk";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { confirmToast } from "../components/ConfirmToast";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export default function EditJob() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { jobDetails, loading } = useSelector((state) => state.job);

  useEffect(() => {
    dispatch(getJobByIdThunk(id));
  }, [dispatch, id]);

  if (loading || !jobDetails) return <Loading />;

  return <EditJobForm jobDetails={jobDetails} id={id} loading={loading} />;
}

function EditJobForm({ jobDetails, id, loading }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: jobDetails.title || "",
    description: jobDetails.description || "",
    company: jobDetails.company || "",
    location: jobDetails.location || "",
    jobType: jobDetails.jobType || "Full-time",
    skills: Array.isArray(jobDetails.skills) ? jobDetails.skills.join(", ") : "",
    salary: jobDetails.salary || "",
  });

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateJobThunk({ id, jobData: form }));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Job updated successfully!");
      navigate("/recruiterdashboard");
    } else {
      toast.error(res.payload || "Update failed");
    }
  };

  const handleDelete = async () => {
    confirmToast("Are you sure you want to delete this job?", async () => {
      const res = await dispatch(deleteJobThunk(id));
      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Job deleted!");
        navigate("/recruiterdashboard");
      } else {
        toast.error(res.payload || "Delete failed");
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
          ← Back
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Edit Job</h2>
      </div>

      <Card className="p-8 shadow-lg">
        <form onSubmit={handleUpdate} className="space-y-5">
          <Input
            label="Job Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            label="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            required
          />
          <Input
            label="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <div>
            <label className="form-label">Description</label>
            <textarea
              className="input h-32 resize-none"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <Input
            label="Skills (comma separated)"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            required
          />
          <Input
            label="Salary"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
          />
          <div>
            <label className="form-label">Job Type</label>
            <select
              value={form.jobType}
              onChange={(e) => setForm({ ...form, jobType: e.target.value })}
              className="input w-full"
            >
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={loading}
              className="flex-1 btn-primary py-2.5 font-medium">
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" onClick={handleDelete}
              className="flex-1 btn-danger py-2.5 font-medium">
              Delete Job
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
