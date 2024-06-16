import { Link } from "react-router-dom";
import styles from "./styles.module.css";

export const Header = () => {
  return (
    <div className={styles.root}>
      <Link to="/todos">Todos</Link>
      <Link to="/create">Create todo</Link>
    </div>
  );
};
