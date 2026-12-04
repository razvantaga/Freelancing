"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function RecentContracts({ contracts }) {
  const recentContracts = [...contracts].reverse().slice(0, 3);

  return (
    <div className="rounded-2xl bg-white p-8">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Recent Contracts
        </h2>

        <Link
          href="/contracts"
          className="flex items-center gap-2 text-sm font-bold text-slate-900 underline-offset-4 hover:underline"
        >
          View all
          <FiArrowRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-slate-200">
        {recentContracts.map((contract) => (
          <Link
            key={contract.id}
            href={`/contracts/${contract.id}`}
            className="-mx-3 flex items-center justify-between rounded-xl px-3 py-4 transition hover:bg-slate-50"
          >
            <div className="min-w-0">
              <p className="truncate font-bold text-slate-900">
                {contract.company_name}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {contract.contract_number}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize ${
                  contract.status === "active"
                    ? "bg-emerald-50 text-emerald-700"
                    : contract.status === "rejected"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-700"
                }`}
              >
                {contract.status}
              </span>

              <p className="mt-2 text-sm capitalize text-slate-500">
                {contract.type}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
