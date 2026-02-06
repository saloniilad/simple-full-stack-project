import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ActivityDetails() {
  const { id } = useParams();
  const [activity, setActivity] = useState(null);

  useEffect(() => {
    api.get(`/activities/${id}`).then(res => {
      setActivity(res.data.data);
    });
  }, []);

  if (!activity) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold">{activity.title}</h1>
      <p className="mt-4">{activity.description}</p>
      <p className="mt-2 text-gray-600">{activity.location}</p>
    </div>
  );
}
