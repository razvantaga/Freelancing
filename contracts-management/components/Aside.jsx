"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FiX } from "react-icons/fi";

export default function Aside({ contracts, handleFilterChange }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);

  const typeLabels = {
    maintenance: "Maintenance",
    pcsolution: "PC Solution",
    consulting: "Consulting",
    service: "Services",
  };

  const statusLabel = {
    active: "Semnat",
    pending: "În așteptare",
    rejected: "Respins",
  };

  const contractsStatus = Array.from(
    contracts
      .reduce((map, contract) => {
        const key = contract.status;

        if (!map.has(key)) {
          map.set(key, {
            key,
            label: statusLabel[key] || key,
            count: 1,
          });
        } else {
          map.get(key).count++;
        }

        return map;
      }, new Map())
      .values(),
  );

  // afisare tipurilor unice si contorizare lor
  const contractsTypes = Array.from(
    contracts
      .reduce((map, contract) => {
        const key = contract.type;

        if (!map.has(key)) {
          map.set(key, {
            key,
            label: typeLabels[key] || key,
            count: 1,
          });
        } else {
          map.get(key).count++;
        }

        return map;
      }, new Map())
      .values(),
  );
  return (
    <>
      <aside
        id="filters"
        className="w-full rounded-2xl bg-white p-6 lg:sticky lg:top-40"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-slate-900">Filtre</p>
            <p className="mt-1 text-sm text-slate-500">
              Refinează lista după status și tip
            </p>
          </div>

          <button
            id="closeFilters"
            type="button"
            aria-label="Închide filtrele"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-slate-900 lg:hidden"
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Status contract */}
        <div className="border-t border-slate-200 py-5">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
            Status contract
          </h2>

          <div className="space-y-1">
            {Array.from(contractsStatus).map((itm, index) => (
              <div key={index}>
                <label
                  htmlFor={index}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <input
                    type="checkbox"
                    id={index}
                    value={itm.key}
                    className="h-4 w-4 cursor-pointer accent-slate-900"
                    checked={searchParams.getAll("status").includes(itm.key)}
                    onChange={(e) =>
                      handleFilterChange("status", itm.key, e.target.checked)
                    }
                  />
                  <span className="flex-1">{itm.label}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                    {itm.count}
                  </span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Tip contract */}
        <div className="border-t border-slate-200 pt-5">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
            Tip contract
          </h2>

          <div className="space-y-1">
            {Array.from(contractsTypes).map((itm, index) => (
              <label
                key={index}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                <input
                  type="checkbox"
                  id={index}
                  value={itm.key}
                  className="h-4 w-4 cursor-pointer accent-slate-900"
                  checked={searchParams.getAll("type").includes(itm.key)}
                  onChange={(e) =>
                    handleFilterChange("type", itm.key, e.target.checked)
                  }
                />

                <span className="flex-1">{itm.label}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  {itm.count}
                </span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
