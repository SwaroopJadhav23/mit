import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function UserProfile() {
  const [user, setUser] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [message, setMessage] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  //  Fetch user data from backend
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        `${API}/auth/user/${currentUser.username}`
      );
      setUser(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  //  Upload profile image
  const handleUpload = async () => {
    if (!selectedImage) {
      setMessage("Please select an image ❌");
      return;
    }

    const formData = new FormData();
    formData.append("username", currentUser.username);
    formData.append("profileImage", selectedImage);

    try {
      await axios.put(
        `${API}/auth/update-profile`,
        formData
      );

      setMessage("Profile image updated ✅");
      setSelectedImage(null);
      fetchUser(); // refresh user data

    } catch (error) {
      setMessage("Upload failed ❌");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <h2>My Profile</h2>

      {/* Profile Image */}
      <div style={styles.imageSection}>
        {user.profileImage ? (
          <img
            src={`http://localhost:5000/uploads/${user.profileImage}`}
            alt="Profile"
            style={styles.image}
          />
        ) : (
          <div style={styles.noImage}>
            No Profile Image
          </div>
        )}
      </div>

      {/* User Info */}
      <div style={styles.info}>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      {/* Upload Section */}
      <div style={styles.uploadSection}>
        <input
          type="file"
          onChange={(e) =>
            setSelectedImage(e.target.files[0])
          }
        />
        <button onClick={handleUpload}>
          Upload Profile Image
        </button>
      </div>

      {message && (
        <p style={{ marginTop: "10px", color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "auto",
    textAlign: "center"
  },
  imageSection: {
    margin: "20px 0"
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover"
  },
  noImage: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    backgroundColor: "#ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "auto"
  },
  info: {
    marginBottom: "20px"
  },
  uploadSection: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  }
};

export default UserProfile;