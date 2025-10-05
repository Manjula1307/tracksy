import React, { useState } from "react";

export default function JobForm({ onAddJob,onClearJobs }) {
  const [form, setForm] = useState({ company: "", role: "", resume: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const formatDriveLink = (link) => {
    const match = link.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    }
    return link;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company || !form.role || !form.resume) return;
    const newJob = {
      id: Date.now().toString(),
      company: form.company,
      role: form.role,
      resume: formatDriveLink(form.resume),
      stage: "Applied",
    };
    onAddJob(newJob);
    setForm({ company: "", role: "", resume: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-sky-50  shadow-lg shadow-gray-200 rounded-2xl p-6 max-w-3xl mx-auto border border-gray-200"
    >
      <h2 className="text-xl font-bold mb-4 text-black ">Add a New Job</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={form.company}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="role"
          placeholder="Role / Position"
          value={form.role}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="url"
          name="resume"
          placeholder="Public Resume Link (Google Drive)"
          value={form.resume}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
        />
      </div>
      
      <div className="flex gap-4">
        <button
          type="submit"
          className="mt-5 bg-sky-950 text-white font-bold px-6 py-2 rounded-lg hover:bg-sky-900 hover:cursor-pointer   transition-all duration-300 shadow-md"
        >
          Add Job
        </button>
        <button
          type="button"
          onClick={() => {
            setForm({ company: "", role: "", resume: "" });
            if (onClearJobs) onClearJobs();
          }}
          className="mt-5 bg-sky-950 text-white font-bold px-6 py-2 rounded-lg hover:bg-sky-900 hover:cursor-pointer   transition-all duration-300 shadow-md"
        >
          Clear All
        </button>
      </div>
    </form>
  );
}
