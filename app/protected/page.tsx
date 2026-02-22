import { redirect } from "next/navigation";

export default function ProtectedPage() {
  // Redirect to dashboard
  redirect("/protected/dashboard");
}
