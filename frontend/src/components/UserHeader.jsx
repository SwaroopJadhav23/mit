import { NavLink, useNavigate } from "react-router-dom";

function UserHeader() {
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
      <div style={styles.logo}>
        <h3>User Dashboard</h3>
      </div>

      <div style={styles.tabs}>
        <NavLink to="/user" end style={navStyle}>
          Home
        </NavLink>

        <NavLink to="/user/about" style={navStyle}>
          About
        </NavLink>

        <NavLink to="/user/contact" style={navStyle}>
          Contact
        </NavLink>

        <NavLink to="/user/profile" style={navStyle}>
          Profile
        </NavLink>

        <NavLink to="/user/projects" style={navStyle}>
          Projects
        </NavLink>
      </div>

      <div style={styles.right}>
        <span style={{ marginRight: "15px" }}>
          👤 {currentUser?.username}
        </span>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

// Active link styling
const navStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#00ffcc" : "#fff",
  fontWeight: isActive ? "bold" : "normal"
});

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#222",
    color: "#fff"
  },
  logo: {},
  tabs: {
    display: "flex",
    gap: "25px"
  },
  right: {
    display: "flex",
    alignItems: "center"
  },
  logoutBtn: {
    padding: "6px 12px",
    cursor: "pointer"
  }
};

export default UserHeader;