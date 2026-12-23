import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { MEMBERS } from '@/lib/adminData.jsx';

export default function TeamMembers({ teamMembers, onEditMember }) {
    return (
        <section className="mb-6" aria-labelledby="teamMembersTitle">
            <h2 className="sr-only" id="teamMembersTitle">
                Team members
            </h2>
            <div className="grid grid-cols-12 gap-6">
                {teamMembers.map((member) => (
                    <div
                        className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-4"
                        key={member.email}
                    >
                        <article className="h-full min-w-0 border border-brand/10 bg-white text-brand transition-colors hover:border-brand/30">
                            <div className="p-6">
                                <div className="mb-4 flex items-center gap-4">
                                    <Avatar
                                        name={member.name}
                                        color={member.color}
                                        size="lg"
                                    />
                                    <div className="min-w-0 grow">
                                        <h3 className="mb-0 text-sm font-semibold">
                                            {member.name}
                                        </h3>
                                        <p className="mb-0 text-sm text-brand-muted">
                                            {member.role}
                                        </p>
                                    </div>
                                    <StatusBadge status={member.status} />
                                </div>
                                <p className="mb-1 flex items-center gap-2 text-sm">
                                    <Icon
                                        name="mail"
                                        size={14}
                                        className="shrink-0 text-brand-muted"
                                    />{' '}
                                    <a
                                        className="min-w-0 truncate"
                                        href={`mailto:${member.email}`}
                                    >
                                        {member.email}
                                    </a>
                                </p>
                                <p className="mb-0 flex items-center gap-2 text-sm text-brand-muted">
                                    <Icon
                                        name="clock"
                                        size={14}
                                        className="shrink-0"
                                    />{' '}
                                    {member.lastSeen}
                                </p>
                            </div>
                            <div className="flex items-center justify-between border-t border-brand/10 bg-transparent px-4 py-3 py-4">
                                <span className="text-sm">
                                    <span className="text-brand-muted">
                                        {member.status === 'Invited'
                                            ? 'Invited in'
                                            : 'Member since'}
                                    </span>{' '}
                                    <span className="font-semibold">
                                        {member.joined}
                                    </span>
                                </span>
                                <button
                                    type="button"
                                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 border border-brand/15 bg-white text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    aria-label={`Edit ${member.name}`}
                                    onClick={() => onEditMember(member)}
                                >
                                    <Icon name="edit" size={14} />
                                </button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}
