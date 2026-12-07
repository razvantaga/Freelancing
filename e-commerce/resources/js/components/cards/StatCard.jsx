export default function StatCard({ stat }) {
    return (
        <div className="flex flex-col-reverse border-t border-brand/20 py-5 text-center">
            <dt className="mt-2 text-xs text-brand-muted">{stat.label}</dt>

            <dd className="font-display text-3xl text-brand md:text-4xl">
                {stat.value}
            </dd>
        </div>
    );
}
