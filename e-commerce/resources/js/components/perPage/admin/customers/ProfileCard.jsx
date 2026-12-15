import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import StatusBadge from '@/components/common/admin/StatusBadge';

export default function ProfileCard() {
    return (
        <section
            className="min-w-0 overflow-hidden border border-brand/10 bg-white text-brand"
            aria-labelledby="profileCardTitle"
        >
            <div
                className="h-24 border-b border-brand/10 bg-brand-light/70"
                aria-hidden="true"
            />
            <div className="p-4 pt-0 text-center">
                <div className="relative dash-profile-avatar mb-4 inline-flex rounded-full border-4 border-white bg-white">
                    <Avatar name="Maria Ionescu" color="primary" size="xl" />
                </div>
                <h2
                    className="mb-1 font-display text-2xl"
                    id="profileCardTitle"
                >
                    Maria Ionescu
                </h2>
                <p className="mb-2 text-sm text-brand-muted">
                    Bucharest, Romania
                </p>
                <StatusBadge status="VIP" />

                <ul className="mt-4 mb-0 grid list-none gap-2 border-t border-brand/10 p-0 pt-4 text-left text-sm">
                    <li className="flex items-center gap-2">
                        <Icon
                            name="mail"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        <a
                            href="mailto:maria.ionescu@example.com"
                            className="break-all"
                        >
                            maria.ionescu@example.com
                        </a>
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="phone"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        +40 721 000 111
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="map-pin"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        Str. Exemplu 12, Bucharest
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="check-circle"
                            size={16}
                            className="text-success"
                        />{' '}
                        Subscribed to newsletter
                    </li>
                </ul>
            </div>
        </section>
    );
}
