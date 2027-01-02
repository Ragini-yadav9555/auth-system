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
    const temp = { ...data };
    const key = e.target.name;
    temp[key] = e.target.value;
    setData(temp);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (data.password !== data.confirmPassword) {
        alert("Confirm Password not matched!!!");
        setData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        return;
      }
      console.log("A");

      const response = await api.post("/register", data);
      console.log(response);

      alert("User Registered Successfully...");
      setData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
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
            required
          />
          <input
            className={styles.inp}
            type="email"
            placeholder="Enter Your Email..."
            name="email"
            value={data.email}
            onChange={handleChange}
            required
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter Password..."
            name="password"
            value={data.password}
            onChange={handleChange}
            required
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Confirm Password..."
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={handleChange}
            required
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
