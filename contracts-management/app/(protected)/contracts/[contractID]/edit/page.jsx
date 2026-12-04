import Link from "next/link";
import WizzardForm from "@/components/WizzardForm";
import { getContractData } from "@/app/(protected)/contracts/actions";
import { notFound } from "next/navigation";

export default async function EditContract({ params }) {
  const { contractID } = await params;

  const result = await getContractData(contractID);

  if (!result.success || !result.contract) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 pt-12 pb-24">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mx-auto mb-8 max-w-4xl">
          <Link
            href="/contracts"
            className="text-sm font-bold text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
          >
            ← Înapoi la contracte
          </Link>
          <h1 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Modifică contractul
          </h1>
        </div>

        <WizzardForm mode="edit" initialData={result.contract} />
      </div>
    </main>
  );
}
