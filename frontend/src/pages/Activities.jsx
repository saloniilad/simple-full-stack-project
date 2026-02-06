import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Activities() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    api.get("/activities").then(res => {
      setActivities(res.data.data);
    });
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {activities.map(a => (
        <Link key={a._id} to={`/activities/${a._id}`}
          className="border p-4 rounded shadow hover:shadow-lg">
          <h3 className="font-bold">{a.title}</h3>
          <p>{a.location}</p>
        </Link>
      ))}
    </div>
  );
}
