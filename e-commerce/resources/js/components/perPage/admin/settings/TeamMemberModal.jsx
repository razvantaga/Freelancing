import Modal from '@/components/common/admin/Modal';
import Icon from '@/components/UI/Icon';

const labelClass = 'mb-1.5 block text-sm font-medium text-brand';
const inputClass =
    'w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';

// Role options of the former invite form; the label matches member.role.
const ROLE_OPTIONS = [
    { value: 'admin', label: 'Admin' },
    { value: 'manager', label: 'Store manager' },
    { value: 'designer', label: 'Designer' },
    { value: 'fulfilment', label: 'Fulfilment' },
    { value: 'support', label: 'Support' },
];

// Invite / edit team member dialog. member is the card data (null when inviting).
export default function TeamMemberModal({ isOpen, member, onClose }) {
    const isEditing = Boolean(member);
    const memberRole =
        ROLE_OPTIONS.find((role) => role.label === member?.role)?.value ?? '';

    return (
        <Modal
            id="teamMemberModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit ' + member.name : 'Invite a team member'}
            footer={
                <>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="teamMemberModalForm"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        {isEditing ? (
                            <>
                                <Icon name="check" size={16} /> Save changes
                            </>
                        ) : (
                            <>
                                <Icon name="user-plus" size={16} /> Send invite
                            </>
                        )}
                    </button>
                </>
            }
        >
            {/* Saving is not wired to the backend yet, so submit stays on the page. */}
            <form
                id="teamMemberModalForm"
                onSubmit={(event) => event.preventDefault()}
            >
                <div className="mb-4">
                    <label htmlFor="teamMemberName" className={labelClass}>
                        Full name
                    </label>
                    <input
                        type="text"
                        id="teamMemberName"
                        name="name"
                        defaultValue={member?.name ?? ''}
                        placeholder="e.g. Andreea Pop"
                        className={inputClass}
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="teamMemberEmail" className={labelClass}>
                        Email address
                    </label>
                    <input
                        type="email"
                        id="teamMemberEmail"
                        name="email"
                        defaultValue={member?.email ?? ''}
                        placeholder="name@example.com"
                        className={inputClass}
                        required
                    />
                </div>
                <label htmlFor="teamMemberRole" className={labelClass}>
                    Role
                </label>
                <div className="relative">
                    <select
                        id="teamMemberRole"
                        name="role"
                        defaultValue={memberRole}
                        className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        required
                    >
                        <option value="" disabled>
                            Select a role
                        </option>
                        {ROLE_OPTIONS.map((role) => (
                            <option key={role.value} value={role.value}>
                                {role.label}
                            </option>
                        ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>
            </form>
        </Modal>
    );
}
