import { Suspense } from "react";
import { unstable_noStore as noStore } from "next/cache";
import EventLoader from "./EventLoader";

export default function EventPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  // Disable caching for this route
  noStore();

  return (
    <Suspense fallback={<div>Loading event details…</div>}>
      {/* Pass params THROUGH, don’t touch it */}
      <EventLoader params={params} />
    </Suspense>
  );
}
