import Chart from "@/components/common/admin/Chart";
import Icon from "@/components/UI/Icon";
import { ADMIN_NAME, DAILY_TARGET_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function WelcomeBanner() {
    const targetOptions = useMemo(() => chartOptions(DAILY_TARGET_CHART), []);

    return (
        <section
            className="relative mb-6 overflow-hidden bg-brand p-6 text-white min-[992px]:p-12"
            aria-labelledby="welcomeTitle"
        >
            <div className="grid grid-cols-12 items-center gap-6">
                <div className="col-span-12 min-[1200px]:col-span-8">
                    <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-white/60 uppercase">
                        <Icon name="zap" size={16} /> Monday, Nov 23
                    </p>
                    <h1
                        className="mb-3 font-display text-4xl leading-tight tracking-tight min-[768px]:text-5xl"
                        id="welcomeTitle"
                    >
                        Good morning, {ADMIN_NAME.split(' ')[0]}
                    </h1>
                    <p className="mb-6 text-sm leading-7 text-white/70 min-[768px]:text-base">
                        Your store is having a strong day. Here is what needs
                        your attention.
                    </p>

                    <ul className="mb-8 flex list-none flex-wrap gap-2 p-0 min-[768px]:gap-3">
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">38</span> orders
                            today
                        </li>
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">8</span> designs to
                            approve
                        </li>
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">$2,140</span>{' '}
                            revenue today
                        </li>
                    </ul>

                    <div className="flex flex-col gap-3 min-[576px]:flex-row min-[576px]:flex-wrap">
                        <a
                            href="/admin/personalizations"
                            className="inline-flex items-center justify-center gap-3 bg-white px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <Icon name="palette" size={18} /> Review designs
                        </a>
                        <a
                            href="/admin/reports"
                            className="inline-flex items-center justify-center gap-3 border border-white/40 px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <Icon name="download" size={18} /> Daily report
                        </a>
                    </div>
                </div>

                <div className="col-span-12 min-[1200px]:col-span-4">
                    <div className="border border-white/20 bg-white/5 p-4 text-center">
                        <Chart
                            id="dailyTargetChart"
                            options={targetOptions}
                            label="Daily revenue target: 72% reached"
                        />
                        <p className="mb-0 text-sm">
                            $2,140 of $3,000 daily target
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}