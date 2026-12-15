import PanelHeader from '@/components/common/admin/PanelHeader';
import { NOTIFICATION_EVENTS } from '@/lib/adminData.jsx';

export default function NotificationSettings() {
    return (
        <section
            id="notificationsSettings"
            role="tabpanel"
            aria-labelledby="notificationsSettingsTab"
            tabIndex="0"
        >
            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Admin notifications"
                    subtitle="Choose how you hear about store events"
                    id="notificationSettingsTitle"
                />

                <div className="overflow-x-auto">
                    <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                        <caption className="sr-only">
                            Notification channels per event
                        </caption>
                        <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                            <tr>
                                <th scope="col">Event</th>
                                <th scope="col" className="text-center">
                                    Email
                                </th>
                                <th scope="col" className="text-center">
                                    In-app
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {NOTIFICATION_EVENTS.map((event) => (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={event.key}
                                >
                                    <th scope="row" className="font-normal">
                                        {event.label}
                                    </th>
                                    <td className="text-center">
                                        <div className="mb-0 flex inline-block items-center gap-2">
                                            <input
                                                className="h-4 w-4 accent-brand"
                                                type="checkbox"
                                                role="switch"
                                                id={`${event.key}Email`}
                                                name={`email[${event.key}]`}
                                                defaultChecked={event.email}
                                            />
                                            <label
                                                className="sr-only text-sm text-brand"
                                                htmlFor={`${event.key}Email`}
                                            >
                                                Email for {event.label}
                                            </label>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="mb-0 flex inline-block items-center gap-2">
                                            <input
                                                className="h-4 w-4 accent-brand"
                                                type="checkbox"
                                                role="switch"
                                                id={`${event.key}App`}
                                                name={`app[${event.key}]`}
                                                defaultChecked={event.app}
                                            />
                                            <label
                                                className="sr-only text-sm text-brand"
                                                htmlFor={`${event.key}App`}
                                            >
                                                In-app alert for {event.label}
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}
