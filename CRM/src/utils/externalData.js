// Demo data shown in the app until it is connected to a real backend
export const incomeLegend = [
    { color: "bg-orange-600", label: "Paid" },
    { color: "bg-orange-200 dark:bg-orange-500/40", label: "Invoiced, still unpaid" },
];

export const chartLegend = [
    { color: "bg-orange-600", label: "Income received" },
    { color: "bg-orange-200 dark:bg-orange-500/40", label: "Expenses" },
];

export const invoicesToChase = [
    { client: "Basalt & Co.", note: "INV-0138 is 17 days late", amount: "$950.00", late: true },
    { client: "Northwind", note: "INV-0133 is 5 days late", amount: "$500.00", late: true },
    { client: "Circuit House", note: "INV-0142 is due Friday", amount: "$2,400.00", late: false },
];

export const paidThisWeek = [
    { client: "Ferro Systems", note: "INV-0141, Friday", amount: "+$1,850.00" },
    { client: "Circuit House", note: "INV-0139, Wednesday", amount: "+$1,200.00" },
    { client: "Vantable Inc.", note: "INV-0136, Tuesday", amount: "+$720.00" },
];

export const profitLossColumns = ["Q1", "Q2", "Q3", "Q4 so far", "2026"];

export const profitLossRows = [
    { label: "Income", values: ["$7,900", "$8,400", "$10,800", "$5,960", "$33,060"], type: "total" },
    { label: "Expenses", values: ["$3,100", "$3,200", "$3,100", "$1,420", "$10,820"], type: "total" },
    {
        label: "Equipment",
        values: ["$800", "$1,000", "$700", "$640", "$3,140"],
        type: "category",
        color: "bg-orange-600",
    },
    {
        label: "Software",
        values: ["$1,100", "$1,150", "$1,250", "$380", "$3,880"],
        type: "category",
        color: "bg-zinc-800 dark:bg-zinc-300",
    },
    { label: "Travel", values: ["$450", "$350", "$400", "$210", "$1,410"], type: "category", color: "bg-amber-400" },
    { label: "Coworking", values: ["$450", "$450", "$450", "$150", "$1,500"], type: "category", color: "bg-teal-500" },
    { label: "Other", values: ["$300", "$250", "$300", "$40", "$890"], type: "category", color: "bg-zinc-400" },
    { label: "Profit", values: ["$4,800", "$5,200", "$7,700", "$4,540", "$22,240"], type: "profit" },
];

export const accountantExports = [
    { label: "Profit and loss", description: "By quarter and category", formats: ["PDF", "CSV"] },
    { label: "Income by client", description: "Every paid invoice", formats: ["CSV"] },
    { label: "Expenses with receipts", description: "23 expenses, 20 receipts", formats: ["ZIP"] },
    { label: "Tax summary", description: "Income, costs, estimated tax", formats: ["PDF"] },
];

export const paymentsNeedingAttention = [
    { client: "Northwind", amount: "$500.00", note: "Card declined, 17 Oct", actionLabel: "Retry", failed: true },
    { client: "Kestrel Labs", amount: "$1,800.00", note: "Clears in 2 days", actionLabel: "View", failed: false },
];
