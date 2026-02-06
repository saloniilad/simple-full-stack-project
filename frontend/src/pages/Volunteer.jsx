import { useState } from "react";
import api from "../api/axios";

export default function Volunteer() {
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/volunteers", form);
    alert("Registered successfully 🎉");
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-10">
      <input className="border p-2 w-full mb-3" placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="border p-2 w-full mb-3" placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="border p-2 w-full mb-3" placeholder="Phone"
        onChange={e => setForm({ ...form, phone: e.target.value })} />
      <textarea className="border p-2 w-full mb-3" placeholder="Interests"
        onChange={e => setForm({ ...form, interests: e.target.value })} />

      <button className="bg-green-600 text-white px-4 py-2 w-full">
        Register
      </button>
    </form>
  );
}
