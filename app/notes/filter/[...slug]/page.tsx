import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { NoteTag } from "@/types/note";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

const PER_PAGE = 12;

function isNoteTag(value: string): value is NoteTag {
  return (
    value === "Todo" ||
    value === "Work" ||
    value === "Personal" ||
    value === "Meeting" ||
    value === "Shopping"
  );
}

export default async function NotesByTagPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  const raw = slug?.[0] ?? "all";
  const initialTag: NoteTag | "all" =
    raw === "all" ? "all" : isNoteTag(raw) ? raw : "all";

  const tag: NoteTag | undefined = initialTag === "all" ? undefined : initialTag;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", { page: 1, perPage: PER_PAGE, search: "", tag: tag ?? null }],
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        search: "",
        ...(tag ? { tag } : {}), // ✅ якщо all — tag не передаємо
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={raw} initialTag={initialTag} />
    </HydrationBoundary>
  );
}
