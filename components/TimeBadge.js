import styles from "./TimeBadge.module.css";

export default function TimeBadge({ minutes, className = "" }) {
  return <span className={`${styles.time} ${className}`}>{minutes} min</span>;
}
