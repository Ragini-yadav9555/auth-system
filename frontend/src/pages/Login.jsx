import { useState } from "react";
import styles from "./Login.module.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/Api";
import { useUser } from "../context/UserContext";
function Login() {
  const { login } = useUser();
  const [data, setData] = useState({
    email: "",
    password: "",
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
      const response = await login(data);
      if (response.success) {
        // setUser(response.data.data);
        alert("User Login Successfully...");
      } else {
        alert(response.message);
      }
      setData({
        email: "",
        password: "",
      });
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
      setData({
        email: "",
        password: "",
      });
    }
  }

  return (
    <>
      <div className={styles.outer}>
        <form onSubmit={handleSubmit}>
          <h1 className={styles.h1}>Login</h1>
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

          <button type="submit" className={styles.loginBtn}>
            Login
          </button>
          <p>
            Don't have an account?{" "}
            <Link to="/register" className={styles.reg}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Login;
