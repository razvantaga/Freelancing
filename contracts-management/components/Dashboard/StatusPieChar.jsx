"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

// Impact palette, keyed by status so a color always means the same status
const STATUS_COLORS = {
  active: "#00a341",
  pending: "#f0c417",
  rejected: "#f83a3a",
};

const getStatusColor = (status, index) =>
  STATUS_COLORS[status] || COLORS[index % COLORS.length];

export default function StatusPieChart({ contracts = [] }) {
  const statusData = Object.values(
    contracts.reduce((acc, contract) => {
      const statusKey = contract.status || "unknown";
      const statusLabel = contract.status || "Necunoscut";

      if (!acc[statusKey]) {
        acc[statusKey] = {
          name: statusLabel,
          value: 0,
        };
      }

      acc[statusKey].value++;

      return acc;
    }, {}),
  );

  const total = statusData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col items-center gap-8 lg:flex-row">
      {/* Chart */}
      <div className="h-[260px] w-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={3}
            >
              {statusData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={getStatusColor(entry.name, index)}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "none",
                boxShadow: "0 5px 15px rgb(26 26 26 / 0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="w-full flex-1 divide-y divide-slate-200">
        {statusData.map((item, index) => {
          const percent = total ? ((item.value / total) * 100).toFixed(0) : 0;

          return (
            <div
              key={item.name}
              className="flex items-center justify-between py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: getStatusColor(item.name, index),
                  }}
                />

                <span className="text-sm font-medium capitalize text-slate-700">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500">{item.value}</span>

                <span className="text-lg font-bold text-slate-900">
                  {percent}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
