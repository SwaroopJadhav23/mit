import { Outlet } from "react-router-dom";
import AdminHeader from "../../components/AdminHeader";

function AdminDashboard() {
  return (
    <div>
      <AdminHeader />

      <div style={{ padding: "30px" }}>
        {/* This will render Home / About / Pricing / Contact */}
        <Outlet />
      </div>
    </div>
  );
}

export default AdminDashboard;