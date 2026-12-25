import styles from "./Login.module.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <div className={styles.outer}>
        <form action="">
          <h1 className={styles.h1}>Login</h1>
          <input
            className={styles.inp}
            type="email"
            placeholder="Enter Your Email..."
          />
          <input
            className={styles.inp}
            type="password"
            placeholder="Enter Password..."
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
