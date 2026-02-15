import axios, { type AxiosResponse } from "axios";
import type { Note, NoteTag, CreateNotePayload } from "@/types/note";

const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

if (!token) {
  // не ламаємо білд, просто попереджаємо
  console.warn("NEXT_PUBLIC_NOTEHUB_TOKEN is not set");
}

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
});

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token ?? ""}`;
  return config;
});

/** -------- Types for requests/responses -------- */

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: NoteTag; // ✅ тільки валідні теги або undefined
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

/** -------- API functions -------- */

export async function fetchNotes(params: FetchNotesParams): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await api.get("/notes", {
    params: {
      page: params.page,
      perPage: params.perPage,
      search: params.search?.trim() || undefined,
      // ✅ якщо tag undefined — axios НЕ відправить параметр tag взагалі
      tag: params.tag,
    },
  });

  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await api.get(`/notes/${id}`);
  return response.data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const response: AxiosResponse<Note> = await api.post("/notes", payload);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await api.delete(`/notes/${id}`);
  return response.data;
}
