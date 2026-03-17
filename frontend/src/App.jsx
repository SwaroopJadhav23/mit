import { Routes, Route } from "react-router-dom";

// Public Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAbout from "./pages/admin/About";
import AdminContact from "./pages/admin/Contact";
import AdminHome from "./pages/admin/Home";
import AdminPricing from "./pages/admin/Pricing";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import UserAbout from "./pages/user/About";
import UserContact from "./pages/user/Contact";
import UserProfile from "./pages/user/Profile";
import UserProjects from "./pages/user/Projects";

function App() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />}>
        <Route index element={<AdminHome />} />
        <Route path="home" element={<AdminHome />} />
        <Route path="about" element={<AdminAbout />} />
        <Route path="pricing" element={<AdminPricing />} />
        <Route path="contact" element={<AdminContact />} />
      </Route>
      {/* User */}
      <Route path="/user" element={<UserDashboard />}>
        <Route index element={<UserAbout />} />
        <Route path="about" element={<UserAbout />} />
        <Route path="contact" element={<UserContact />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="projects" element={<UserProjects />} />
      </Route>

    </Routes>
  );
}

export default App;