"use client";

import { FiFileText, FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";

export default function DashboardHeader({ contracts = [] }) {
  const totalContracts = contracts.length;

  const totalAmount = contracts.reduce((sum, contract) => {
    const amount = Number(contract.amount);
    return Number.isFinite(amount) ? sum + amount : sum;
  }, 0);

  const formattedTotalAmount = new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: "RON",
    maximumFractionDigits: 0,
  }).format(totalAmount);

  const statusCount = contracts.reduce((acc, contract) => {
    const status = contract.status || "unknown";

    acc[status] = (acc[status] || 0) + 1;

    console.log(`Status: ${status}, Count: ${acc[status]}`); // Debugging line

    return acc;
  }, {});

  const stats = [
    {
      label: "Total Contracts",
      value: totalContracts,
      description: "All contracts",
      icon: FiFileText,
      iconStyle: "bg-slate-100 text-slate-900",
    },
    {
      label: "Active Contracts",
      value: statusCount.active || 0,
      description: "Currently active",
      icon: FiCheckCircle,
      iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Pending Contracts",
      value: statusCount.pending || 0,
      description: "Waiting approval",
      icon: FiClock,
      iconStyle: "bg-amber-50 text-amber-700",
    },
    {
      label: "Rejected Contracts",
      value: statusCount.rejected || 0,
      description: "Rejected contracts",
      icon: FiXCircle,
      iconStyle: "bg-red-50 text-red-700",
    },
  ];

  return (
    <section className="mb-6 grid gap-6 md:grid-cols-2 xl:grid-cols-6">
      <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-8 text-white md:col-span-2">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
          Total portfolio value
        </p>

        <p className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
          {formattedTotalAmount}
        </p>

        <p className="mt-4 text-sm text-white/70">
          Sum of all contract values
        </p>
      </div>

      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.label} className="rounded-2xl bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                {item.label}
              </p>

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.iconStyle}`}
              >
                <Icon size={18} />
              </div>
            </div>

            <h2 className="mt-6 text-5xl font-bold text-slate-900">
              {item.value}
            </h2>

            <p className="mt-3 text-sm text-slate-500">{item.description}</p>
          </div>
        );
      })}
    </section>
  );
}
