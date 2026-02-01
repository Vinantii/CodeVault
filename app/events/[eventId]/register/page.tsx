import { Suspense } from "react";
import { unstable_noStore as noStore } from "next/cache";
import RegisterLoader from "./RegisterLoader";

export default function RegisterPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  noStore();

  return (
    <Suspense fallback={<div>Loading registration…</div>}>
      <RegisterLoader params={params} />
    </Suspense>
  );
}
