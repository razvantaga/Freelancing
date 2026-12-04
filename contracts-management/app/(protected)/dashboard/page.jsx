"use client";

import ContractTypeChart from "@/components/Dashboard/ContractTypeChar";
import StatusPieChart from "@/components/Dashboard/StatusPieChar";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import RecentContracts from "@/components/Dashboard/RecentContract";
import ActivityFeed from "@/components/Dashboard/AcivityFeed";
import Link from "next/link";
import ContractGrowthChart from "@/components/Dashboard/ContractGrouthChart";
import { supabase } from "@/lib/supabase/client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);

  useEffect(() => {
    const getContracts = async () => {
      const { data, error } = await supabase
        .from("contracts")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("Eroare la încărcarea contractelor:", error);
        return;
      }

      setContracts(data || []);
    };

    getContracts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
              Overview
            </p>
            <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
              Dashboard
            </h1>

            <p className="mt-4 text-lg text-slate-600">
              Overview of all contracts and recent activity.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contracts/create"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
            >
              + Adaugă contract
            </Link>

            <Link
              href="/contracts"
              className="inline-flex items-center justify-center rounded-full border border-slate-900 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white"
            >
              Vezi contracte
            </Link>
          </div>
        </div>

        <DashboardHeader contracts={contracts} />

        <section className="mb-6 grid gap-6 xl:grid-cols-2">
          <div className="rounded-2xl bg-white p-8">
            <div className="mb-8 flex items-start justify-between flex-col">
              <h2 className="text-2xl font-bold text-slate-900">
                Contracts by status
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Distribution of all contracts grouped by contract status.
              </p>
            </div>
            <StatusPieChart contracts={contracts} />
          </div>
          <div className="rounded-2xl bg-white p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Contracts by type
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Distribution of all contracts grouped by contract type.
              </p>
            </div>
            <ContractTypeChart contracts={contracts} />
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2 mb-6">
          <ContractGrowthChart contracts={contracts} />
          <RecentContracts contracts={contracts} />
        </section>

        <section className="grid gap-6 xl:grid-cols-1">
          <ActivityFeed />
        </section>
      </div>
    </main>
  );
}
