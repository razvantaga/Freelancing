const baselineY = 190;
const chartWidth = 600;
const chartHeight = 160;
const sidePadding = 40;

export default function BarChart({ data = [], label = "Monthly income and outstanding amount" }) {
    const maxTotal = Math.max(0, ...data.map((item) => item.paid + item.unpaid));
    const gridMax = Math.max(2000, Math.ceil(maxTotal / 2000) * 2000);
    const pixelsPerDollar = chartHeight / gridMax;
    const gridSteps = [0, 1, 2, 3, 4].map((step) => (step * gridMax) / 4);
    const barSpacing = data.length > 1 ? (chartWidth - sidePadding * 2) / data.length : chartWidth - sidePadding * 2;
    const barWidth = Math.min(50, barSpacing * 0.53);
    const toHeight = (amount) => amount * pixelsPerDollar;

    return (
        <svg className="mt-5 h-auto w-full" viewBox="0 0 600 220" role="img" aria-label={label}>
            <g className="dark:stroke-zinc-800" stroke="#e4e4e7" strokeWidth="1">
                {gridSteps.map((step) => {
                    const y = baselineY - toHeight(step);
                    return <line key={step} x1="0" y1={y} x2="600" y2={y} />;
                })}
            </g>
            <g className="dark:fill-zinc-500" fill="#71717a" fontSize="12" textAnchor="start">
                {gridSteps.slice(1).map((step) => {
                    const label = step >= 1000 ? `$${step / 1000}k` : `$${step}`;
                    return (
                        <text key={step} x="2" y={baselineY - toHeight(step) - 4}>
                            {label}
                        </text>
                    );
                })}
            </g>
            <g fill="#ea580c">
                {data.map((item, index) => (
                    <rect
                        key={item.month}
                        x={sidePadding + index * barSpacing + (barSpacing - barWidth) / 2}
                        y={baselineY - toHeight(item.paid)}
                        width={barWidth}
                        height={toHeight(item.paid)}
                        rx="3"
                    />
                ))}
            </g>
            <g className="dark:fill-orange-500/40" fill="#fed7aa">
                {data.map((item, index) => (
                    <rect
                        key={item.month}
                        x={sidePadding + index * barSpacing + (barSpacing - barWidth) / 2}
                        y={baselineY - toHeight(item.paid + item.unpaid)}
                        width={barWidth}
                        height={toHeight(item.unpaid)}
                        rx="3"
                    />
                ))}
            </g>
            <g className="dark:fill-zinc-500" fill="#71717a" fontSize="12" textAnchor="middle">
                {data.map((item, index) => (
                    <text key={item.month} x={sidePadding + index * barSpacing + barSpacing / 2} y="209">
                        {item.month}
                    </text>
                ))}
            </g>
        </svg>
    );
}
