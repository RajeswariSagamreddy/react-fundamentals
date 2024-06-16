import clsx from "clsx";
import styles from "./styles.module.css";
import { string } from "prop-types";

export const Loader = ({ className }) => (
  <div className={clsx(styles.loader, className)} />
);

Loader.propTypes = {
  className: string,
};
