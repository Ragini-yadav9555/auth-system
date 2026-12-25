import styles from "./Header.module.css";
import { Link } from "react-router-dom";
function Header() {
  return (
    <>
      <header className={styles.box}>
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
