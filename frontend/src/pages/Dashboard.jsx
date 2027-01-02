import api from "../api/Api";
import { useUser } from "../context/UserContext";
import styles from "./Dashboard.module.css";
import { Link, useNavigate } from "react-router-dom";
function Dashboard() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  async function handleOnClick() {
    try {
      const response = await logout();
      console.log(response);
      alert("User Logout Successfully...");
      navigate("/login");
    } catch (err) {
      alert(err.response.data.message);
    }
  }
  return (
    <>
      <header className={styles.box}>
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/update-password">Update Password</Link>
          <button onClick={handleOnClick} className={styles.logBtn}>
            {" "}
            Logout
          </button>
        </nav>
      </header>
      <h1 className={styles.h1}>Welcome {user?.name} </h1>
    </>
  );
}
export default Dashboard;
