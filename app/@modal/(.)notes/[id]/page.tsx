"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/Modal/Modal";
import NotePreview from "@/components/NotePreview/NotePreview";

export default function NotePreviewModalPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();

  return (
    <Modal onClose={() => router.back()}>
      <NotePreview id={params.id} />
    </Modal>
  );
}
