import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/admin/create-activity"
          className="p-6 border rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold">➕ Create Activity</h2>
          <p className="text-gray-600 mt-2">
            Add new NGO activities
          </p>
        </Link>

        <Link
          to="/admin/volunteers"
          className="p-6 border rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold">🙋 View Volunteers</h2>
          <p className="text-gray-600 mt-2">
            See registered volunteers
          </p>
        </Link>
      </div>
    </div>
  );
}
