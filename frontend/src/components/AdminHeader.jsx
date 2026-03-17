import { NavLink, useNavigate } from "react-router-dom";

function AdminHeader() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("isLoggedin");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      {/* Logo / Title */}
      <div style={styles.logo}>
        <h2>Admin Panel 👑</h2>
      </div>

      {/* Navigation Tabs */}
      <div style={styles.tabs}>
        <NavLink to="/admin" end style={navStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/admin/home" style={navStyle}>
          Home
        </NavLink>

        <NavLink to="/admin/about" style={navStyle}>
          About
        </NavLink>

        <NavLink to="/admin/pricing" style={navStyle}>
          Pricing
        </NavLink>

        <NavLink to="/admin/contact" style={navStyle}>
          Contact
        </NavLink>
      </div>

      {/* Right Section */}
      <div style={styles.right}>
        <span style={{ marginRight: "15px" }}>
          👑 {currentUser?.username}
        </span>

        <button
          onClick={handleLogout}
          style={styles.logoutBtn}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

/* Active Link Styling */
const navStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#00ffcc" : "#ffffff",
  fontWeight: isActive ? "bold" : "normal",
  borderBottom: isActive ? "2px solid #00ffcc" : "none",
  paddingBottom: "4px"
});

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#111827",
    color: "#ffffff"
  },
  logo: {
    fontWeight: "bold"
  },
  tabs: {
    display: "flex",
    gap: "30px"
  },
  right: {
    display: "flex",
    alignItems: "center"
  },
  logoutBtn: {
    padding: "6px 14px",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default AdminHeader;