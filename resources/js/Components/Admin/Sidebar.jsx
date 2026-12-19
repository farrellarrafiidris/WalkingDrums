import { Link, router } from '@inertiajs/react';

const commonLinks = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Menus', href: '/admin/menus' },
    { label: 'Promos', href: '/admin/promos' },
];

const superAdminLinks = [
    { label: 'Branches', href: '/admin/branches' },
    { label: 'Categories', href: '/admin/categories' },
    { label: 'Users', href: '/admin/users' },
    { label: 'Settings', href: '/admin/settings' },
];

export default function Sidebar({ user }) {
    const isSuperAdmin = user?.role === 'super_admin';

    return (
        <aside className="w-56 shrink-0 border-r border-hairline bg-surface flex flex-col justify-between">
            <div>
                <div className="h-14 px-5 flex items-center border-b border-hairline">
                    <Link href="/admin" className="font-serif text-lg text-primary">
                        WD Admin
                    </Link>
                </div>
                <nav className="p-3 space-y-1 text-sm">
                    {commonLinks.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="block px-3 py-2 text-primary hover:bg-canvas transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                    {isSuperAdmin && (
                        <>
                            <div className="pt-3 pb-1 px-3 text-[11px] uppercase tracking-wider text-muted">
                                Super Admin
                            </div>
                            {superAdminLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block px-3 py-2 text-primary hover:bg-canvas transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </>
                    )}
                </nav>
            </div>
            <div className="p-3 border-t border-hairline">
                <button
                    type="button"
                    onClick={() => router.post('/logout')}
                    className="w-full text-left px-3 py-2 text-xs text-muted hover:text-brand transition-colors cursor-pointer"
                >
                    Logout
                </button>
            </div>
        </aside>
    );
}
