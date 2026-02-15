
export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  total?: number;
}

export type Tag = 'Work' | 'Personal' | 'Important' | 'Ideas';