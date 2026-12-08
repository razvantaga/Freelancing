const formatters = new Map();

function getFormatter(currency) {
  if (!formatters.has(currency)) {
    formatters.set(
      currency,
      new Intl.NumberFormat("ro-RO", { style: "currency", currency, minimumFractionDigits: 2 })
    );
  }
  return formatters.get(currency);
}

const toneClasses = {
  income: "text-income",
  expense: "text-expense",
  neutral: "",
};

// Renders a monetary value. The "amount" class lets privacy mode blur it.
export default function Amount({ value, currency = "RON", type = "neutral", signed = false, className = "" }) {
  const number = Number(value);

  if (value === null || value === undefined || Number.isNaN(number)) {
    return <span className={`amount text-muted ${className}`}>—</span>;
  }

  let formatted;
  try {
    formatted = getFormatter(currency).format(Math.abs(number));
  } catch (error) {
    console.warn(`Unsupported currency "${currency}".`, error);
    formatted = `${Math.abs(number).toFixed(2)} ${currency}`;
  }

  // With "signed", income/expense amounts get an explicit +/− based on their type.
  const isNegative = signed && type !== "neutral" ? type === "expense" : number < 0;
  const sign = isNegative ? "−" : signed && type === "income" ? "+" : "";

  return (
    <span className={`amount tabular-nums ${toneClasses[type] ?? ""} ${className}`}>
      {sign}
      {formatted}
    </span>
  );
}
