import { useState } from "react";
import styles from "./Register.module.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/Api";
function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // try {
    //   await api.post("/register", data);
    //   alert("User Registered Successfully...");
    //   setData({
    //     name: "",
    //     email: "",
    //     password: "",
    //     confirmPassword: "",
    //   });
    //   navigate("/login");
    // } catch (err) {
    //   console.log("ERROR: ", err.message);
    // }
    const response = await api.post("/register");
    if (response.success) {
      alert("rrrrrr");
    } else {
      alert(response.message);
    }
  }

  return (
    <>
      <div className={styles.outer}>
        <form action="" onSubmit={handleSubmit}>
          <h1 className={styles.h1}>Register </h1>
          <input
            className={styles.inp}
            type="text"
            placeholder="Enter Your Name..."
            name="name"
            value={data.name}
            onChange={handleChange}
          />
          <input
            className={styles.inp}
            type="email"
            placeholder="Enter Your Email..."
            name="email"
            value={data.email}
            onChange={handleChange}
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter Password..."
            name="password"
            value={data.password}
            onChange={handleChange}
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Confirm Password..."
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={handleChange}
          />
          <button type="submit" className={styles.registerBtn}>
            Register
          </button>
          <p>
            Already Account?{" "}
            <Link to="/login" className={styles.log}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Register;
