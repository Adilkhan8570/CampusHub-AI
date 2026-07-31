import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadNoteApi } from "../../api/noteApi.js";

const UploadNote = () => {
  const [form, setForm] = useState({ title: "", description: "", subject: "", department: "", semester: "", tags: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please select a file to upload");

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    formData.append("file", file);

    setLoading(true);
    setError("");
    try {
      await uploadNoteApi(formData);
      navigate("/notes");
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Upload Study Notes</h1>

      {error && <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20">{error}</div>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <input name="title" placeholder="Title" required onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
        <div className="grid grid-cols-2 gap-4">
          <input name="subject" placeholder="Subject" required onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
          <input name="department" placeholder="Department" required onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input name="semester" type="number" placeholder="Semester" required onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
          <input name="tags" placeholder="Tags (comma separated)" onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
        </div>
        <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" required onChange={(e) => setFile(e.target.files[0])} className="w-full text-sm" />

        <button type="submit" disabled={loading} className="w-full rounded-lg bg-primary-600 py-2.5 font-medium text-white hover:bg-primary-700 disabled:opacity-60">
          {loading ? "Uploading..." : "Upload Note"}
        </button>
      </form>
    </div>
  );
};

export default UploadNote;
