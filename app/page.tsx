import Link from "next/link";
import css from "./Home.module.css";

export default function HomePage() {
  return (
    <main className={css.main}>
      <h1 className={css.title}>NoteHub</h1>
      <p className={css.description}>Manage your notes quickly and easily.</p>

      <div className={css.actions}>
        <Link className={css.link} href="/notes">
          Open notes
        </Link>
      </div>
    </main>
  );
}
