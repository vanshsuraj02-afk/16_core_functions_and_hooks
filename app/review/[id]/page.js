import { notFound } from "next/navigation";

export default function ReviewPage({ params }) {
  const { id } = params;

  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    // invalid id -> show segment not-found
    return notFound();
  }

  // example validation: only ids 1..10 exist
  if (numericId > 10 || numericId < 1) {
    return notFound();
  }

  return (
    <div>
      <h1>Review for item {id}</h1>
      <p>Details for review item #{id}.</p>
    </div>
  );
}

