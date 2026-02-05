import { Suspense } from "react";
import RegisterLoader from "./RegisterLoader";

export default async function RegisterPage(props: {
  params: Promise<{ eventId: string }>;
}) {
  const params = await props.params;
  const eventId = params.eventId;

  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]">Loading registration…</div>}>
      <RegisterLoader eventId={eventId} />
    </Suspense>
  );
}
