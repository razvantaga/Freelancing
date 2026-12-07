import { useState } from 'react';

import FormField from '@/components/common/FormField';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import { accountInputClass, initialAccountPassword } from '@/lib/data';

export default function ProfileSection({ user }) {
    const [profile, setProfile] = useState(user);
    const [password, setPassword] = useState(initialAccountPassword);

    const [profileMessage, setProfileMessage] = useState('');
    const [passwordMessage, setPasswordMessage] = useState('');

    const updateProfile = (name, value) => {
        setProfile((current) => ({
            ...current,
            [name]: value,
        }));

        setProfileMessage('');
    };

    const handleProfileSubmit = (event) => {
        event.preventDefault();

        setProfileMessage(
            'Your changes are ready. Connect this form to your Laravel profile update endpoint to save them.',
        );
    };

    const handlePasswordSubmit = (event) => {
        event.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            setPasswordMessage('The new passwords do not match.');
            return;
        }

        if (password.newPassword.length < 8) {
            setPasswordMessage(
                'Your password must contain at least 8 characters.',
            );
            return;
        }

        setPasswordMessage(
            'Validation successful. Connect this form to Laravel to update your password.',
        );

        setPassword(initialAccountPassword);
    };

    return (
        <section>
            <div className="mb-7">
                <SectionHeading
                    title="Personal details"
                    description="Keep your contact information up to date."
                />
            </div>

            <form
                onSubmit={handleProfileSubmit}
                className="border-b border-brand/10 pb-10"
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="profile-first-name" label="First name">
                        <Input
                            id="profile-first-name"
                            type="text"
                            autoComplete="given-name"
                            required
                            value={profile.firstName}
                            onChange={(event) =>
                                updateProfile('firstName', event.target.value)
                            }
                            className={accountInputClass}
                        />
                    </FormField>

                    <FormField id="profile-last-name" label="Last name">
                        <Input
                            id="profile-last-name"
                            type="text"
                            autoComplete="family-name"
                            required
                            value={profile.lastName}
                            onChange={(event) =>
                                updateProfile('lastName', event.target.value)
                            }
                            className={accountInputClass}
                        />
                    </FormField>

                    <FormField id="profile-email" label="Email address">
                        <Input
                            id="profile-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={profile.email}
                            onChange={(event) =>
                                updateProfile('email', event.target.value)
                            }
                            className={accountInputClass}
                        />
                    </FormField>

                    <FormField
                        id="profile-phone"
                        label={
                            <>
                                Phone number
                                <span className="ml-1 font-normal text-brand-muted">
                                    (optional)
                                </span>
                            </>
                        }
                    >
                        <Input
                            id="profile-phone"
                            type="tel"
                            autoComplete="tel"
                            value={profile.phone}
                            onChange={(event) =>
                                updateProfile('phone', event.target.value)
                            }
                            className={accountInputClass}
                        />
                    </FormField>
                </div>

                {profileMessage && (
                    <p role="status" className="mt-5 text-sm text-brand-muted">
                        {profileMessage}
                    </p>
                )}

                <Button
                    type="submit"
                    className="mt-7 bg-brand px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-opacity hover:opacity-85"
                >
                    Save changes
                </Button>
            </form>

            <div className="mt-10">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-brand-light text-brand">
                        <Icon name="lock" size={18} />
                    </div>

                    <div>
                        <h3 className="font-display text-2xl text-brand">
                            Change password
                        </h3>

                        <p className="mt-1 text-xs text-brand-muted">
                            Choose a strong password to protect your account.
                        </p>
                    </div>
                </div>

                <form onSubmit={handlePasswordSubmit} className="space-y-5">
                    <FormField id="current-password" label="Current password">
                        <Input
                            id="current-password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password.currentPassword}
                            onChange={(event) =>
                                setPassword((current) => ({
                                    ...current,
                                    currentPassword: event.target.value,
                                }))
                            }
                            className={accountInputClass}
                        />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField id="new-password" label="New password">
                            <Input
                                id="new-password"
                                type="password"
                                autoComplete="new-password"
                                minLength={8}
                                required
                                value={password.newPassword}
                                onChange={(event) =>
                                    setPassword((current) => ({
                                        ...current,
                                        newPassword: event.target.value,
                                    }))
                                }
                                className={accountInputClass}
                            />

                            <p className="mt-2 text-xs text-brand-muted">
                                At least 8 characters.
                            </p>
                        </FormField>

                        <FormField
                            id="confirm-password"
                            label="Confirm new password"
                        >
                            <Input
                                id="confirm-password"
                                type="password"
                                autoComplete="new-password"
                                minLength={8}
                                required
                                value={password.confirmPassword}
                                onChange={(event) =>
                                    setPassword((current) => ({
                                        ...current,
                                        confirmPassword: event.target.value,
                                    }))
                                }
                                className={accountInputClass}
                            />
                        </FormField>
                    </div>

                    {passwordMessage && (
                        <p role="status" className="text-sm text-brand-muted">
                            {passwordMessage}
                        </p>
                    )}

                    <Button
                        type="submit"
                        className="border border-brand px-6 py-3 text-xs font-medium tracking-wider text-brand uppercase transition-colors hover:bg-brand hover:text-white"
                    >
                        Update password
                    </Button>
                </form>
            </div>
        </section>
    );
}
