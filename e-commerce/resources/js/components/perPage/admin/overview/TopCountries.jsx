import PanelHeader from "@/components/common/admin/PanelHeader";
import ProgressBar from "@/components/common/admin/ProgressBar";
import { COUNTRIES } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";

export default function TopCountries() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="topCountriesTitle"
        >
            <PanelHeader
                title="Top countries"
                subtitle="Where your customers order from"
                id="topCountriesTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Sessions, orders and revenue by country
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Country</th>
                            <th scope="col" className="text-right">
                                Sessions
                            </th>
                            <th scope="col" className="text-right">
                                Orders
                            </th>
                            <th scope="col" className="text-right">
                                Revenue
                            </th>
                            <th scope="col" className="w-1/4">
                                Share
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {COUNTRIES.map((country) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={country.code}
                            >
                                <th scope="row" className="font-normal">
                                    <span className="inline-flex items-center gap-2">
                                        <span
                                            className={
                                                'inline-flex items-center px-3 py-1.5 text-xs font-medium whitespace-nowrap ' +
                                                adminColorClasses(country.color)
                                            }
                                        >
                                            {country.code}
                                        </span>
                                        {country.name}
                                    </span>
                                </th>
                                <td className="text-right">
                                    {country.sessions}
                                </td>
                                <td className="text-right">{country.orders}</td>
                                <td className="text-right font-semibold">
                                    {country.revenue}
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <ProgressBar
                                            value={country.share}
                                            color={country.color}
                                            label={
                                                country.name + ' revenue share'
                                            }
                                            className="grow"
                                        />
                                        <span className="w-10 shrink-0 text-right text-sm">
                                            {country.share}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}