import { useState } from "react";
import styles from "./Login.module.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/Api";
function Login() {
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
      const response = await api.post("/login", data);
      console.log(response);
      alert("User Login Successfully...");
      setData({
        email: "",
        password: "",
      });
      navigate("/dashboard");
    } catch (err) {
      alert(err.response.data.message);
      setData({
        email: "",
        password: "",
      });
    }
  }

  return (
    <>
      <div className={styles.outer}>
        <form action="" onSubmit={handleSubmit}>
          <h1 className={styles.h1}>Login</h1>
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
