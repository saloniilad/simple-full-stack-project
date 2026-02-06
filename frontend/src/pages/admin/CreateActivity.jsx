import { useState } from "react";
import api from "../../api/axios";

export default function CreateActivity() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: ""
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/activities", form);
      alert("✅ Activity created successfully");
      setForm({ title: "", description: "", date: "", location: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Create New Activity</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="border p-2 w-full rounded"
          placeholder="Activity Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="border p-2 w-full rounded"
          placeholder="Description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="date"
          className="border p-2 w-full rounded"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          className="border p-2 w-full rounded"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <button
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 w-full rounded hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Activity"}
        </button>
      </form>
    </div>
  );
}
