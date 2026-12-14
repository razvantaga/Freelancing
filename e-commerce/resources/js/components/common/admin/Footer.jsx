export default function Footer() {
    return (
        <footer className="flex flex-wrap justify-between gap-2 border-t border-brand/10 px-4 py-4 text-xs text-brand-muted min-[1200px]:px-12">
            <p className="mb-0">
                © 2026 Northwind Admin. All rights reserved.
            </p>
            <ul className="mb-0 flex list-none flex-wrap p-0">
                <li className="mr-2 inline-block">
                    <a
                        href="/"
                        className="text-brand-muted no-underline transition-colors hover:text-brand"
                    >
                        Storefront
                    </a>
                </li>{' '}
                <li className="mr-2 inline-block">
                    <a
                        href="/terms"
                        className="text-brand-muted no-underline transition-colors hover:text-brand"
                    >
                        Terms
                    </a>
                </li>{' '}
                <li className="mr-2 inline-block">
                    <a
                        href="/privacy-policy"
                        className="text-brand-muted no-underline transition-colors hover:text-brand"
                    >
                        Privacy
                    </a>
                </li>
            </ul>
        </footer>
    );
}
