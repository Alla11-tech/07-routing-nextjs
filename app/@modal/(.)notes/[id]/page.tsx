"use client";

import Modal from "@/components/Modal/Modal";
import NotePreviewClient from "./NotePreview.client";
import { useRouter } from "next/navigation";
import { use } from "react";

export default function NotePreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const handleClose = () => {
    router.back();
  };

  return (
    <Modal onClose={handleClose}>
      <NotePreviewClient id={id} />
    </Modal>
  );
}