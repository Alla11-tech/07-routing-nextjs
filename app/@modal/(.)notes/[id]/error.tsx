"use client";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return <p>Could not fetch note preview. {error.message}</p>;
}
