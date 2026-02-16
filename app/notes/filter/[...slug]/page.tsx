import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import type { NoteTag } from "@/types/note";

const PER_PAGE = 12;

const VALID_TAGS = ["Todo", "Work", "Personal", "Meeting", "Shopping", "all"];

export default async function NotesFilterPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const tag = slug[0] as NoteTag | "all";

  if (!VALID_TAGS.includes(tag)) {
    return (
      <div>
        <p>Invalid tag: {tag}</p>
      </div>
    );
  }

  const queryClient = new QueryClient();

  const filterTag = tag === "all" ? undefined : (tag as NoteTag);

  await queryClient.prefetchQuery({
    queryKey: [
      "notes",
      { page: 1, perPage: PER_PAGE, search: "", tag: filterTag },
    ],
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        search: "",
        tag: filterTag,
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}