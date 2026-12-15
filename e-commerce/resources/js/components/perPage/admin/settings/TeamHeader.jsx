import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';
import { useState } from 'react';

export default function TeamHeader() {
    const [isInviteOpen, setIsInviteOpen] = useState(false);

    return (
        <>
            <PageHeading
                title="Team & roles"
                subtitle="Who has access to the admin and what they can do"
                crumbs={[
                    { label: 'Dashboard', url: '/admin/dashboard' },
                    { label: 'Team & roles' },
                ]}
            >
                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => setIsInviteOpen(true)}
                >
                    <Icon name="user-plus" size={16} /> Invite member
                </button>
            </PageHeading>

            <div
                className={`fixed inset-0 z-50 items-center justify-center bg-brand/50 p-4 transition-opacity duration-200 ${isInviteOpen ? 'flex' : 'hidden'}`}
                id="inviteMemberModal"
                tabIndex="-1"
                role="dialog"
                aria-modal={isInviteOpen ? 'true' : undefined}
                aria-labelledby="inviteMemberTitle"
                aria-hidden={!isInviteOpen}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        setIsInviteOpen(false);
                    }
                }}
            >
                <div className="mx-auto w-full max-w-lg items-center">
                    <form
                        className="w-full border-0 bg-white"
                        action="/admin/team"
                        method="post"
                    >
                        <div className="flex items-center justify-between border-b border-brand/10 px-6 py-4">
                            <h2
                                className="font-display text-xl text-brand"
                                id="inviteMemberTitle"
                            >
                                Invite a team member
                            </h2>
                            <button
                                type="button"
                                className="inline-flex items-center justify-center p-2 text-brand-muted transition-colors after:text-xl after:leading-none after:content-['×'] hover:bg-brand-light/60"
                                onClick={() => setIsInviteOpen(false)}
                                aria-label="Close"
                            />
                        </div>
                        <div className="p-6">
                            <div className="mb-4">
                                <label
                                    htmlFor="inviteEmail"
                                    className="mb-1.5 block text-sm font-medium text-brand"
                                >
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                    id="inviteEmail"
                                    name="email"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                            <label
                                htmlFor="inviteRole"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Role
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                    id="inviteRole"
                                    name="role"
                                    defaultValue="designer"
                                    required
                                >
                                    <option value="admin">Admin</option>
                                    <option value="manager">
                                        Store manager
                                    </option>
                                    <option value="designer">Designer</option>
                                    <option value="fulfilment">
                                        Fulfilment
                                    </option>
                                    <option value="support">Support</option>
                                </select>
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                    <Icon name="chevron-down" size={16} />
                                </span>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 border-t border-brand/10 px-6 py-4">
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                onClick={() => setIsInviteOpen(false)}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                                Send invite
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
