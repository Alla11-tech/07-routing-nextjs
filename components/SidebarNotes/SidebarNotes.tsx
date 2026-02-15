import Link from 'next/link';
import css from './SidebarNotes.module.css';

const TAGS = [
  { label: 'All notes', value: 'all' },
  { label: 'Work', value: 'Work' },
  { label: 'Personal', value: 'Personal' },
  { label: 'Important', value: 'Important' },
  { label: 'Ideas', value: 'Ideas' },
];

export default function SidebarNotes() {
  return (
    <aside>
      <ul className={css.menuList}>
        {TAGS.map((tag) => (
          <li key={tag.value} className={css.menuItem}>
            <Link href={`/notes/filter/${tag.value}`} className={css.menuLink}>
              {tag.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}