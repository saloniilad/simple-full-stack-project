import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/volunteers")
      .then((res) => {
        setVolunteers(res.data.data);
      })
      .catch(() => {
        alert("Unauthorized or error fetching volunteers");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Registered Volunteers</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2 text-left">Name</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Phone</th>
              <th className="border p-2 text-left">Interests</th>
              <th className="border p-2 text-left">Joined</th>
            </tr>
          </thead>

          <tbody>
            {volunteers.map((v) => (
              <tr key={v._id} className="hover:bg-gray-50">
                <td className="border p-2">{v.name}</td>
                <td className="border p-2">{v.email}</td>
                <td className="border p-2">{v.phone}</td>
                <td className="border p-2">{v.interests || "-"}</td>
                <td className="border p-2">
                  {new Date(v.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
