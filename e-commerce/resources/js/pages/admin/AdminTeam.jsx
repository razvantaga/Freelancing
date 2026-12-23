import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import TeamHeader from '@/components/perPage/admin/settings/TeamHeader';
import TeamMembers from '@/components/perPage/admin/settings/TeamMembers';
import RolesPermissions from '@/components/perPage/admin/settings/RolesPermissions';
import TeamWorkload from '@/components/perPage/admin/settings/TeamWorkload';
import TeamMemberModal from '@/components/perPage/admin/settings/TeamMemberModal';
import { useEffect, useState } from 'react';

export default function AdminTeam({ teamMembers }) {
    // member is null when inviting a new member.
    const [memberModal, setMemberModal] = useState({
        isOpen: false,
        member: null,
    });

    useEffect(() => {
        document.title = 'Team & roles | Northwind Admin';
    }, []);

    const openMemberModal = (member = null) =>
        setMemberModal({ isOpen: true, member });

    const closeMemberModal = () =>
        setMemberModal({ isOpen: false, member: null });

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
                        <TeamHeader onInvite={() => openMemberModal()} />
                        <TeamMembers teamMembers={teamMembers} onEditMember={openMemberModal} />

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

            <TeamMemberModal
                key={memberModal.member?.id ?? 'new'}
                isOpen={memberModal.isOpen}
                member={memberModal.member}
                onClose={closeMemberModal}
            />
        </>
    );
}
