import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';






















import { MEMBERS, PERMISSIONS, ROLES, TEAM_WORKLOAD_CHART } from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';
import { default as React, useEffect, useState } from 'react';






















function TeamHeader() {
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

function TeamMembers() {
    return (
        <section className="mb-6" aria-labelledby="teamMembersTitle">
            <h2 className="sr-only" id="teamMembersTitle">
                Team members
            </h2>
            <div className="grid grid-cols-12 gap-6">
                {MEMBERS.map((member) => (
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
                                    <span className="font-semibold">
                                        {member.tasks}
                                    </span>{' '}
                                    <span className="text-brand-muted">
                                        tasks this week
                                    </span>
                                </span>
                                <button
                                    type="button"
                                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 border border-brand/15 bg-white text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    aria-label={`Edit ${member.name}`}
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

function RolesPermissions() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="rolesPermissionsTitle"
        >
            <PanelHeader
                title="Roles & permissions"
                subtitle="Default access for each role"
                id="rolesPermissionsTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Permission matrix by role
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Permission</th>
                            {ROLES.map((role) => (
                                <th
                                    scope="col"
                                    className="text-center"
                                    key={role}
                                >
                                    {role}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {PERMISSIONS.map((permission) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={permission.name}
                            >
                                <th scope="row" className="text-sm font-normal">
                                    {permission.name}
                                </th>
                                {permission.access.map((allowed, index) => (
                                    <td
                                        className="text-center"
                                        key={ROLES[index] || index}
                                    >
                                        {allowed ? (
                                            <span className="inline-flex rounded-full bg-success/10 p-1 text-success">
                                                <Icon name="check" size={14} />
                                                <span className="sr-only">
                                                    Allowed
                                                </span>
                                            </span>
                                        ) : (
                                            <span className="inline-flex rounded-full bg-secondary/10 p-1 text-secondary">
                                                <Icon name="close" size={14} />
                                                <span className="sr-only">
                                                    Not allowed
                                                </span>
                                            </span>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

const TEAM_WORKLOAD_OPTIONS = buildOptions(TEAM_WORKLOAD_CHART);

function TeamWorkload() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="teamWorkloadTitle"
        >
            <PanelHeader
                title="Workload"
                subtitle="Tasks completed this week"
                id="teamWorkloadTitle"
            />

            <div className="p-6">
                <Chart
                    id="teamWorkloadChart"
                    options={TEAM_WORKLOAD_OPTIONS}
                    label="Bar chart of tasks completed per team member"
                />
            </div>
        </section>
    );
}

export default function AdminTeam() {
    useEffect(() => {
        document.title = 'Team & roles | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="team" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <TeamHeader />
                        <TeamMembers />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <RolesPermissions />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TeamWorkload />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
