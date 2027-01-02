import { useState } from "react";
import styles from "./UpdatePassword.module.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/Api";
function UpdatePassword() {
  const [data, setData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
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
    if (data.newPassword !== data.confirmPassword) {
      alert("Confirm Password not matched!!!");
      setData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      return;
    }
    try {
      const response = await api.put("/update-password", data);
      console.log(response);
      alert("Password Updated Successfully...");
    } catch (err) {
      alert(err.response.data.message);
    }
  }
  return (
    <>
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
            required
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter New Password..."
            name="newPassword"
            value={data.newPassword}
            onChange={handleChange}
            required
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Confirm New Password..."
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="submit" className={styles.loginBtn}>
            Update Password
          </button>
          <br />
          <br />

          <Link to="/dashboard" className={styles.reg}>
            Back to Dashboard
          </Link>
        </form>
      </div>
    </>
  );
}

export default UpdatePassword;
