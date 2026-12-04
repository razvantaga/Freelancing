import { redirect } from "next/navigation";

// The contracts list lives under the protected layout, which enforces authentication
export default function Home() {
  redirect("/contracts");
}
