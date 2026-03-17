import { Outlet } from "react-router-dom";
import UserHeader from "../../components/UserHeader";

function UserDashboard() {
  return (
    <div>
      <UserHeader />
      <div style={{ padding: "30px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default UserDashboard;   