"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const months = [
  "Ian",
  "Feb",
  "Mar",
  "Apr",
  "Mai",
  "Iun",
  "Iul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function ContractGrowthChart({ contracts = [] }) {
  const currentYear = new Date().getFullYear();

  const chartData = months.map((month) => ({
    month,
    contracts: 0,
  }));

  contracts.forEach((contract) => {
    if (!contract.date_picker) return;

    const date = new Date(contract.date_picker);
    const year = date.getFullYear();
    const month = date.getMonth();

    if (year === currentYear) {
      chartData[month].contracts++;
    }
  });

  return (
    <div className="rounded-2xl bg-white p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Contract Growth
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Number of contracts created each month ({currentYear})
        </p>
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="contractGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f0c417" stopOpacity={0.5} />

                <stop offset="95%" stopColor="#f0c417" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" stroke="#e3e3e3" />

            <XAxis
              dataKey="month"
              tick={{
                fill: "#666666",
                fontSize: 13,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{
                fill: "#666666",
                fontSize: 13,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "none",
                boxShadow: "0 5px 15px rgb(26 26 26 / 0.1)",
              }}
            />

            <Area
              type="monotone"
              dataKey="contracts"
              stroke="#1a1a1a"
              strokeWidth={3}
              fill="url(#contractGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
