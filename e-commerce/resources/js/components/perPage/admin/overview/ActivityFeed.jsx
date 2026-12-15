import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { ACTIVITY } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";

export default function ActivityFeed() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="activityTitle"
        >
            <PanelHeader
                title="Activity"
                subtitle="What happened in the store today"
                id="activityTitle"
            />

            <div className="p-6">
                <ul className="mb-0 list-none p-0">
                    {ACTIVITY.map((item) => (
                        <li
                            className="dash-timeline-item relative flex gap-4 pb-4"
                            key={item.time}
                        >
                            <span
                                className={
                                    'inline-flex shrink-0 self-start p-2 ' +
                                    adminColorClasses(item.color)
                                }
                            >
                                <Icon name={item.icon} size={14} />
                            </span>
                            <div>
                                <p className="mb-0 text-sm">{item.text}</p>
                                <p className="mb-0 text-xs text-brand-muted">
                                    {item.time}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}