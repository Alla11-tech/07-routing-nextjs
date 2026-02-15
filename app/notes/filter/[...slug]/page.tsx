'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import type { Note } from '@/types/note';
import Link from 'next/link';
import css from './NotesPage.module.css';

export default function FilteredNotesPage() {
  const params = useParams();
  const slug = params?.slug;
  const tag = (Array.isArray(slug) ? slug[0] : slug) || 'all';

  const { data, isLoading, error } = useQuery({
    queryKey: ['notes', tag],
    queryFn: () => fetchNotes(tag === 'all' ? undefined : tag),
  });

  if (isLoading) return <div>Loading notes...</div>;
  if (error) return <div>Error loading notes.</div>;

  const notes = data?.notes || [];

  return (
    <div className={css.container}>
      <h1 className={css.title}>
        {tag === 'all' ? 'All Notes' : `${tag} Notes`}
      </h1>

      {notes.length === 0 ? (
        <p className={css.empty}>No notes found.</p>
      ) : (
        <div className={css.notesList}>
          {notes.map((note: Note) => (
            <Link
              key={note.id}
              href={`/notes/${note.id}`}
              className={css.noteCard}
            >
              <h2 className={css.noteTitle}>{note.title}</h2>
              <p className={css.noteContent}>
                {note.content.substring(0, 100)}
                {note.content.length > 100 ? '...' : ''}
              </p>
              <div className={css.noteMeta}>
                <span className={css.noteTag}>{note.tag}</span>
                <span className={css.noteDate}>
                  {new Date(note.createdAt).toLocaleDateString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}