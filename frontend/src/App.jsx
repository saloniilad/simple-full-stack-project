import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Activities from "./pages/Activities";
import ActivityDetails from "./pages/ActivityDetails";
import Volunteer from "./pages/Volunteer";
import { AuthProvider } from "./context/AuthContext";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CreateActivity from "./pages/admin/CreateActivity";
import Volunteers from "./pages/admin/Volunteers";
import Chatbot from "./components/Chatbot";


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/activities/:id" element={<ActivityDetails />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/create-activity" element={<CreateActivity />} />
          <Route path="/admin/volunteers" element={<Volunteers />} />

        </Routes>
         <Chatbot />
      </BrowserRouter>
    </AuthProvider>
  );
}
