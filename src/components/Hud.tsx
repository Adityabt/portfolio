import { Link } from "react-router-dom";
import { profile } from "../content";
import { useClock } from "../hooks/useClock";
import { useScrollProgress } from "../hooks/useScrollProgress";
import styles from "./Hud.module.css";

const city = profile.homeLocation.split(",")[0];
const coordinates = "12.97°N 77.59°E";

export function Hud() {
  const time = useClock();
  const progress = useScrollProgress();

  return (
    <>
      <Link to="/" className={`mono-label ${styles.corner} ${styles.home}`}>
        {profile.nickname} / Portfolio
      </Link>

      <div
        className={`mono-label ${styles.corner} ${styles.topRight}`}
        aria-hidden="true"
      >
        <span>{city}</span>
        <span>{coordinates}</span>
        <span className={styles.clock}>
          <span className={styles.led} />
          {time} IST
        </span>
      </div>

      <div
        className={`mono-label ${styles.corner} ${styles.bottomLeft}`}
        aria-hidden="true"
      >
        <span>Scroll</span>
        <span className={styles.value}>{String(progress).padStart(3, "0")}%</span>
      </div>
    </>
  );
}