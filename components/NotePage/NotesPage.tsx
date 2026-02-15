import css from "./NotePage.module.css";

interface NotePageProps {
  children: React.ReactNode;
}

export default function NotePage({ children }: NotePageProps) {
  return <div className={css.container}>{children}</div>;
}
