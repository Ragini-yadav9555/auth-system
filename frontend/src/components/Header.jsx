import styles from "./Header.module.css";
import { Link, useLocation } from "react-router-dom";
import { UserRound } from "lucide-react";
import { useUser } from "../context/UserContext";

function Header() {
  const { user } = useUser();
  const location = useLocation();
  if (location.pathname === "/dashboard") {
    return null;
  }
  return (
    <>
      <header className={styles.box}>
        <nav className={styles.nav}>
          {/* {user ? ( */}
          {/* <> */}
          {/* <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <UserRound /> */}
          {/* </> */}
          {/* ) : ( */}
          {/* <> */}
          <Link to="/">Home</Link>
          {!user ? (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          ) : (
            <Link to="/dashboard">Dashboard</Link>
          )}
          {/* </> */}
          {/* )} */}
        </nav>
      </header>
    </>
  );
}

export default Header;
