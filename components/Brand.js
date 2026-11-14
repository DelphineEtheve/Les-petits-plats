import styles from "./Brand.module.css";
import Link from "next/link";
export default function Brand() {
  return (
    <Link
      className={styles.brand}
      href="/"
      aria-label="Les Petits Plats, accueil"
    >
      LES PETITS PLATS{" "}
      <span className={styles.brandMark} aria-hidden="true">
        ◉
      </span>
    </Link>
  );
}
