import axios from 'axios';
import type { Note, FetchNotesResponse } from '@/types/note';

export async function fetchNotes(tag?: string): Promise<FetchNotesResponse> {
  const params = tag ? { tag } : {};
  const response = await axios.get('/api/notes', { params });
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await axios.get(`/api/notes/${id}`);
  return response.data;
}