import Input from '@/components/UI/Input';
import { Link } from '@inertiajs/react';

export default function TermsSection({ accepted, onChange }) {
    return (
        <div className="mb-8">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-brand-muted">
                <Input
                    type="checkbox"
                    name="terms"
                    checked={accepted}
                    onChange={onChange}
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-brand"
                />

                <span>
                    I have read and agree to the{' '}
                    <Link
                        href="/terms"
                        className="text-brand underline underline-offset-4"
                    >
                        Terms & Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                        href="/privacy-policy"
                        className="text-brand underline underline-offset-4"
                    >
                        Privacy Policy
                    </Link>
                    .
                </span>
            </label>
        </div>
    );
}
