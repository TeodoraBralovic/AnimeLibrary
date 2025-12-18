import styles from "./Header.module.scss";
import logo from "../../assets/logo.png";
import { Input } from "../Input/Input";
import { Link } from "react-router-dom";

const Header = ({ getAnimes, search }) => {
  const onSearchChange = (value, key) => {
    if (key === "Enter" && value) {
      getAnimes(value);
    }
  };

  return (
    <header className={styles.header}>
      <section className={styles.wrapper}>
        <Link to="/">
          <img className={styles.logo} src={logo} alt="logo" />
        </Link>

        {search && (
          <div className={styles.searchWrapper}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <Input placeholder="Search" onChange={onSearchChange} />
          </div>
        )}
      </section>
    </header>
  );
};

export { Header };
