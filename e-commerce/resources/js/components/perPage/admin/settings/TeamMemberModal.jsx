import { update as updateTeamMember } from '@/actions/App/Http/Controllers/Admin/TeamController';

import Modal from '@/components/common/admin/Modal';
import Icon from '@/components/UI/Icon';
import { useForm } from '@inertiajs/react';

const labelClass = 'mb-1.5 block text-sm font-medium text-brand';
const inputClass =
    'w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';

// The value matches roles.slug and the label matches member.role.
const ROLE_OPTIONS = [
    { value: 'admin', label: 'Admin' },
    { value: 'manager', label: 'Manager' },
    { value: 'designer', label: 'Designer' },
    { value: 'fulfilment', label: 'Fulfilment' },
    { value: 'support', label: 'Support' },
];

export default function TeamMemberModal({ isOpen, member, onClose }) {
    const isEditing = Boolean(member);

    function validateTeamMember(values) {
        const validationErrors = {};

        if (!values.name?.trim()) {
            validationErrors.name = 'Name is required.';
        } else if (values.name.length > 255) {
            validationErrors.name = 'Name cannot exceed 255 characters.';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!values.email?.trim()) {
            validationErrors.email = 'Email is required.';
        } else if (!emailRegex.test(values.email)) {
            validationErrors.email = 'Please enter a valid email address.';
        } else if (values.email.length > 255) {
            validationErrors.email = 'Email cannot exceed 255 characters.';
        }

        if (!values.role) {
            validationErrors.role = 'Please select a role.';
        }

        return validationErrors;
    }


    const form = useForm({
        name: member?.name ?? '',
        email: member?.email ?? '',
        role: ROLE_OPTIONS.find((role) => role.label === member?.role)?.value ?? ''
    });

    const { data, setData, processing, errors, clearErrors, setError } = form;

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        const nextValue = type === 'checkbox' ? checked : value;

        setData(name, nextValue);

        if (errors[name]) {
            const fieldError = validateTeamMember({
                ...data,
                [name]: nextValue,
            })[name];

            if (fieldError) {
                setError(name, fieldError);
            } else {
                clearErrors(name);
            }
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateTeamMember(data);

        if (Object.keys(validationErrors).length > 0) {
            clearErrors();
            setError(validationErrors);
            return;
        }

        if (isEditing) {
            form.submit(updateTeamMember(member.id), {
                preserveScroll: true,
                // The redirect reloads the table; the modal closes on success.
                onSuccess: () => onClose(),
            });
        } else {
            console.log('success');
        }
    }

    return (
        <Modal
            id="teamMemberModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit member ' + data.name : 'Invite a team member'}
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
                        disabled={processing}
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
            {/* Inviting is not wired to the backend yet; only editing is saved. */}
            <form
                id="teamMemberModalForm"
                onSubmit={(event) => handleSubmit(event)}
            >
                <div className="mb-4">
                    <label htmlFor="teamMemberName" className={labelClass}>
                        Full name
                    </label>
                    <input
                        type="text"
                        id="teamMemberName"
                        name="name"
                        defaultValue={data.name}
                        placeholder="e.g. Andreea Pop"
                        className={inputClass}
                        onChange={handleChange}
                    />
                    {errors.name && (
                        <p className="mt-1 mb-4 text-sm text-red-600">
                            {errors.name}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label htmlFor="teamMemberEmail" className={labelClass}>
                        Email address
                    </label>
                    <input
                        type="email"
                        id="teamMemberEmail"
                        name="email"
                        defaultValue={data.email}
                        placeholder="name@example.com"
                        className={inputClass}
                        onChange={handleChange}
                        required
                    />
                    {errors.email && (
                        <p className="mt-1 mb-4 text-sm text-red-600">
                            {errors.email}
                        </p>
                    )}
                </div>
                <label htmlFor="teamMemberRole" className={labelClass}>
                    Role
                </label>
                <div className="relative">
                    <select
                        id="teamMemberRole"
                        name="role"
                        defaultValue={data.role}
                        className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        onChange={handleChange}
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
                    {errors.role && (
                        <p className="mt-1 mb-4 text-sm text-red-600">
                            {errors.role}
                        </p>
                    )}
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>
            </form>
        </Modal>
    );
}
