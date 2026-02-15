import { ReactNode } from 'react';
import css from './LayoutNotes.module.css';

interface FilterLayoutProps {
  children: ReactNode;
  sidebar: ReactNode; // ← Додати це
}

export default function FilterLayout({
  children,
  sidebar, 
}: FilterLayoutProps) {
  return (
    <div className={css.layout}>
      {sidebar} {/* ← Додати це */}
      <main className={css.main}>{children}</main>
    </div>
  );
}