import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { TIMELINE_EVENTS } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";

export default function OrderTimeline() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderTimelineTitle"
        >
            <PanelHeader
                title="Timeline"
                subtitle="Order history and internal notes"
                id="orderTimelineTitle"
            />

            <div className="p-6">
                <form className="mb-6 flex gap-2" action="#">
                    <label htmlFor="orderNote" className="sr-only">
                        Add an internal note
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="orderNote"
                        name="note"
                        placeholder="Add an internal note..."
                    />
                    <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2 border border-brand bg-brand px-5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Post
                    </button>
                </form>

                <ul className="mb-0 list-none p-0">
                    {TIMELINE_EVENTS.map((event) => (
                        <li
                            className="dash-timeline-item relative flex gap-4 pb-4"
                            key={event.title}
                        >
                            <span
                                className={
                                    'inline-flex h-8 w-8 shrink-0 items-center justify-center self-start ' +
                                    adminColorClasses(event.color)
                                }
                            >
                                <Icon name={event.icon} size={14} />
                            </span>
                            <div>
                                <p className="mb-0 text-sm font-semibold">
                                    {event.title}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted">
                                    {event.text}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted/70">
                                    {event.time}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}