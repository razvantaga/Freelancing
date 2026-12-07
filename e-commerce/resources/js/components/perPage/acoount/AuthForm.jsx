import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';

function inputClass(hasError) {
    return `w-full border bg-white px-4 py-3.5 text-sm text-brand outline-none transition-colors placeholder:text-brand-muted/50 focus:border-brand ${
        hasError ? 'border-red-500' : 'border-brand/15'
    }`;
}

function AuthField({
    id,
    name,
    label,
    type = 'text',
    autoComplete,
    placeholder,
    value,
    onChange,
    error,
}) {
    return (
        <FormField id={id} label={label}>
            <Input
                id={id}
                type={type}
                name={name}
                autoComplete={autoComplete}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                className={inputClass(error)}
            />

            {error && (
                <p id={`${id}-error`} className="mt-2 text-xs text-red-600">
                    {error}
                </p>
            )}
        </FormField>
    );
}

export default function AuthForm({ mode }) {
    const isRegister = mode === 'register';
    const { data, setData, post, processing, errors, reset } = useForm(
        isRegister
            ? {
                  first_name: '',
                  last_name: '',
                  email: '',
                  password: '',
                  password_confirmation: '',
                  terms: false,
                  newsletter: false,
              }
            : {
                  email: '',
                  password: '',
                  remember: false,
              },
    );

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] =
        useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (isRegister && !data.terms) {
            return;
        }

        post(isRegister ? '/register' : '/login', {
            onFinish: () => {
                if (isRegister) {
                    reset('password', 'password_confirmation');
                } else {
                    reset('password');
                }
            },
        });
    };

    return (
        <div className="border border-brand/10 bg-white p-6 shadow-sm md:p-9 lg:p-10">
            <div className="mb-8">
                <p className="mb-3 text-xs font-medium tracking-[0.18em] text-brand-muted uppercase">
                    {isRegister ? 'Welcome to Northwind' : 'Welcome back'}
                </p>

                <h2 className="font-display text-3xl text-brand md:text-4xl">
                    {isRegister
                        ? 'Create your account.'
                        : 'Good to see you again.'}
                </h2>

                <p className="mt-3 text-sm leading-6 text-brand-muted">
                    {isRegister
                        ? 'Join us to manage your orders, save your favourite products and enjoy a smoother shopping experience.'
                        : 'Log in to track your orders, manage your account and enjoy a faster checkout experience.'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {isRegister && (
                    <div className="grid gap-5 sm:grid-cols-2">
                        <AuthField
                            id="register-first-name"
                            name="first_name"
                            label="First name"
                            autoComplete="given-name"
                            placeholder="First name"
                            value={data.first_name}
                            onChange={(event) =>
                                setData('first_name', event.target.value)
                            }
                            error={errors.first_name}
                        />

                        <AuthField
                            id="register-last-name"
                            name="last_name"
                            label="Last name"
                            autoComplete="family-name"
                            placeholder="Last name"
                            value={data.last_name}
                            onChange={(event) =>
                                setData('last_name', event.target.value)
                            }
                            error={errors.last_name}
                        />
                    </div>
                )}

                <AuthField
                    id={isRegister ? 'register-email' : 'login-email'}
                    name="email"
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                />

                <div
                    className={
                        isRegister ? 'grid gap-5 sm:grid-cols-2' : undefined
                    }
                >
                    <FormField
                        id={isRegister ? 'register-password' : 'login-password'}
                        label="Password"
                        labelClassName="text-xs font-medium text-brand"
                        labelAside={
                            !isRegister && (
                                <Link
                                    href="/contact"
                                    className="text-xs text-brand-muted underline underline-offset-4 transition-colors hover:text-brand"
                                >
                                    Need help signing in?
                                </Link>
                            )
                        }
                        labelRowClassName="mb-2 flex items-center justify-between gap-3"
                    >
                        <div className="relative">
                            <Input
                                id={
                                    isRegister
                                        ? 'register-password'
                                        : 'login-password'
                                }
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                autoComplete={
                                    isRegister
                                        ? 'new-password'
                                        : 'current-password'
                                }
                                placeholder={
                                    isRegister
                                        ? 'Create password'
                                        : 'Enter your password'
                                }
                                minLength={isRegister ? 8 : undefined}
                                value={data.password}
                                onChange={(event) =>
                                    setData('password', event.target.value)
                                }
                                required
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={
                                    errors.password
                                        ? `${
                                              isRegister ? 'register' : 'login'
                                          }-password-error`
                                        : undefined
                                }
                                className={`${inputClass(errors.password)} ${
                                    isRegister ? 'pr-16' : 'pr-20'
                                }`}
                            />

                            <Button
                                type="button"
                                onClick={() =>
                                    setShowPassword((current) => !current)
                                }
                                className="absolute top-1/2 right-4 -translate-y-1/2 text-xs font-medium text-brand-muted transition-colors hover:text-brand"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </Button>
                        </div>

                        {isRegister && (
                            <p className="mt-2 text-xs text-brand-muted">
                                At least 8 characters.
                            </p>
                        )}

                        {errors.password && (
                            <p
                                id={`${
                                    isRegister ? 'register' : 'login'
                                }-password-error`}
                                className="mt-2 text-xs text-red-600"
                            >
                                {errors.password}
                            </p>
                        )}
                    </FormField>

                    {isRegister && (
                        <FormField
                            id="register-password-confirmation"
                            label="Confirm password"
                        >
                            <div className="relative">
                                <Input
                                    id="register-password-confirmation"
                                    type={
                                        showPasswordConfirmation
                                            ? 'text'
                                            : 'password'
                                    }
                                    name="password_confirmation"
                                    autoComplete="new-password"
                                    placeholder="Repeat password"
                                    minLength={8}
                                    value={data.password_confirmation}
                                    onChange={(event) =>
                                        setData(
                                            'password_confirmation',
                                            event.target.value,
                                        )
                                    }
                                    required
                                    className={`${inputClass(false)} pr-16`}
                                />

                                <Button
                                    type="button"
                                    onClick={() =>
                                        setShowPasswordConfirmation(
                                            (current) => !current,
                                        )
                                    }
                                    className="absolute top-1/2 right-4 -translate-y-1/2 text-xs font-medium text-brand-muted hover:text-brand"
                                    aria-label={
                                        showPasswordConfirmation
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                >
                                    {showPasswordConfirmation ? 'Hide' : 'Show'}
                                </Button>
                            </div>
                        </FormField>
                    )}
                </div>

                {isRegister ? (
                    <div className="space-y-4 border-t border-brand/10 pt-5">
                        <label className="flex cursor-pointer items-start gap-3">
                            <Input
                                type="checkbox"
                                name="terms"
                                checked={data.terms}
                                onChange={(event) =>
                                    setData('terms', event.target.checked)
                                }
                                required
                                className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
                            />

                            <span className="text-xs leading-6 text-brand-muted">
                                I agree to the{' '}
                                <Link
                                    href="/terms"
                                    target="_blank"
                                    className="font-medium text-brand underline underline-offset-4"
                                >
                                    Terms & Conditions
                                </Link>{' '}
                                and{' '}
                                <Link
                                    href="/privacy-policy"
                                    target="_blank"
                                    className="font-medium text-brand underline underline-offset-4"
                                >
                                    Privacy Policy
                                </Link>
                                .
                            </span>
                        </label>

                        {errors.terms && (
                            <p className="text-xs text-red-600">
                                {errors.terms}
                            </p>
                        )}

                        <label className="flex cursor-pointer items-start gap-3">
                            <Input
                                type="checkbox"
                                name="newsletter"
                                checked={data.newsletter}
                                onChange={(event) =>
                                    setData('newsletter', event.target.checked)
                                }
                                className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
                            />

                            <span className="text-xs leading-6 text-brand-muted">
                                Send me news, product updates and exclusive
                                offers.
                            </span>
                        </label>
                    </div>
                ) : (
                    <label className="flex cursor-pointer items-center gap-3">
                        <Input
                            type="checkbox"
                            name="remember"
                            checked={data.remember}
                            onChange={(event) =>
                                setData('remember', event.target.checked)
                            }
                            className="h-4 w-4 accent-brand"
                        />

                        <span className="text-sm text-brand-muted">
                            Keep me logged in
                        </span>
                    </label>
                )}

                <Button
                    type="submit"
                    disabled={processing || (isRegister && !data.terms)}
                    className={`flex w-full items-center justify-center gap-3 bg-brand px-6 py-4 text-xs font-medium tracking-[0.16em] text-white uppercase transition-opacity hover:opacity-85 ${
                        isRegister
                            ? 'disabled:cursor-not-allowed disabled:opacity-50'
                            : 'disabled:cursor-not-allowed disabled:opacity-60'
                    }`}
                >
                    {processing
                        ? isRegister
                            ? 'Creating account...'
                            : 'Logging in...'
                        : isRegister
                          ? 'Create account'
                          : 'Log in'}
                    {!processing && <span aria-hidden="true">→</span>}
                </Button>
            </form>

            <div className="my-7 border-t border-brand/10" />

            <p className="text-center text-sm text-brand-muted">
                {isRegister ? 'Already have an account? ' : 'New here? '}
                <Link
                    href={isRegister ? '/login' : '/register'}
                    className="font-medium text-brand underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                    {isRegister ? 'Log in' : 'Create an account'}
                </Link>
            </p>
        </div>
    );
}
