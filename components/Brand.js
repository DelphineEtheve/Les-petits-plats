import Link from "next/link";

export default function Brand() {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="Les Petits Plats, accueil"
    >
      LES PETITS PLATS

      <span
        className="brand-mark"
        aria-hidden="true"
      >
        ◉
      </span>
    </Link>
  );
}