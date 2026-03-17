import { Link } from "react-router-dom";

function Landing() {
  return (
    <div style={styles.container}>
      <h1>Welcome to Website</h1>
      <p>Please Login or Register to start working with us</p>

      <div style={styles.buttons}>
        <Link to="/login">
          <button style={styles.button}>
            Login
          </button>
        </Link>

        <Link to="/register">
          <button style={styles.button}>
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px"
  },
  buttons: {
    marginTop: "30px"
  },
  button: {
    padding: "10px 20px",
    margin: "10px",
    cursor: "pointer"
  }
};

export default Landing;