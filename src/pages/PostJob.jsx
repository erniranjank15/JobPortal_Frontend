import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createJobThunk } from "../features/job/jobThunk";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export default function PostJob() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.job);
  const [form, setForm] = useState({
    title: "", description: "", company: "", location: "",
    jobType: "Full-time", skills: "", salary: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(createJobThunk(form));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Job posted successfully!");
      navigate("/recruiterdashboard");
    } else {
      toast.error(res.payload || "Failed to post job");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Post a Job</h2>
        <p className="text-gray-500">Create a new job listing to start receiving applications</p>
      </div>

      <Card className="p-8 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Job Title"
            placeholder="e.g. Senior React Developer"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            label="Company Name"
            placeholder="e.g. Tech Corp Inc."
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            required
          />
          <Input
            label="Location"
            placeholder="e.g. New York, NY or Remote"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <div>
            <label className="form-label">Job Description</label>
            <textarea
              className="input h-32 resize-none"
              placeholder="Describe the role, responsibilities, and requirements..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <Input
            label="Skills (comma separated)"
            placeholder="e.g. React, Node.js, TypeScript, AWS"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            required
            helperText="Used for AI candidate matching"
          />
          <Input
            label="Salary (optional)"
            placeholder="e.g. 5-8 LPA or $80k-$120k"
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
          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            {loading ? "Posting Job..." : "Post Job"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
