import styles from "./Dashboard.module.css";
import { Link } from "react-router-dom";
function Dashboard() {
  return (
    <>
      <header className={styles.box}>
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/update-password">Update Password</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>
      {/* <h1 className={styles.h1}>Welcome </h1> */}
    </>
  );
}
export default Dashboard;
