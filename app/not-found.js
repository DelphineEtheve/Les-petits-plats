import styles from "./not-found.module.css";
import bannerStyles from "@/components/Banner.module.css";
import Link from "next/link";
import Brand from "@/components/Brand";
export const metadata = { title: "Page introuvable" };
export default function NotFound() {
  return (
    <main className={`${bannerStyles.background} ${styles.notFound}`}>
      <Brand />
      <div>
        <h1>404 :(</h1>
        <h2>La page que vous demandez est introuvable.</h2>
        <Link href="/">Revenir aux recettes →</Link>
      </div>
    </main>
  );
}
