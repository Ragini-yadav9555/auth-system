import { useState } from "react";
import styles from "./Dashboard.module.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/Api";
function Dashboard() {
  const [data, setData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const navigate = useNavigate();

  function handleChange(e) {
    const temp = { ...data };
    const key = e.target.name;
    temp[key] = e.target.value;
    setData(temp);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
    } catch (err) {
      console.log("ERROR: ", err.message);
    }
  }
  return (
    <>
      <h1 className={styles.h1}>Welcome </h1>
      <div className={styles.outer}>
        <form action="" onSubmit={handleSubmit}>
          <h1 className={styles.h1}>Update Password</h1>
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter Old Password..."
            name="oldPassword"
            value={data.oldPassword}
            onChange={handleChange}
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter New Password..."
            name="newPassword"
            value={data.newPassword}
            onChange={handleChange}
          />

          <button type="submit" className={styles.loginBtn}>
            Save
          </button>
          <br />
          <br />

          <Link to="/login" className={styles.reg}>
            Login
          </Link>
        </form>
      </div>
    </>
  );
}

export default Dashboard;
