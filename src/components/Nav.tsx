import { Link } from "react-router-dom";
import styles from "./Nav.module.css";

const items = [
  { label: "Work", hash: "#work" },
  { label: "Profile", hash: "#profile" },
  { label: "Connect", hash: "#connect" },
];

export function Nav() {
  return (
    <nav className={`glass ${styles.nav}`} aria-label="Primary">
      {items.map((item) => (
        <Link
          key={item.hash}
          to={{ pathname: "/", hash: item.hash }}
          className={styles.link}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}