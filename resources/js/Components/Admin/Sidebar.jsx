import { Link, router, usePage } from '@inertiajs/react';
import {
    ArrowUpRight,
    FolderTree,
    LayoutDashboard,
    LogOut,
    Megaphone,
    Settings,
    Store,
    Users,
    UtensilsCrossed,
    X,
} from 'lucide-react';

const commonLinks = [
    { label: 'Dashboard', href: '/admin', exact: true, icon: LayoutDashboard },
    { label: 'Menu & Stok', href: '/admin/menus', icon: UtensilsCrossed },
    { label: 'Promo & Event', href: '/admin/promos', icon: Megaphone },
];

const superAdminLinks = [
    { label: 'Cabang & Venue', href: '/admin/branches', icon: Store },
    { label: 'Kategori Menu', href: '/admin/categories', icon: FolderTree },
    { label: 'User Admin', href: '/admin/users', icon: Users },
    { label: 'Site Settings', href: '/admin/settings', icon: Settings },
];

function SidebarContent({ user, url, onNavigate }) {
    const isSuperAdmin = user?.role === 'super_admin';

    const isActive = (item) => {
        if (item.exact) {
            return url === item.href || url === `${item.href}/`;
        }
        return url === item.href || url.startsWith(`${item.href}/`) || url.startsWith(`${item.href}?`);
    };

    return (
        <div className="h-full flex flex-col justify-between bg-surface">
            <div>
                <div className="h-16 px-5 flex items-center justify-between border-b border-hairline">
                    <Link
                        href="/admin"
                        onClick={onNavigate}
                        className="font-serif text-xl text-primary tracking-tight"
                    >
                        Walking Drums
                    </Link>
                    {onNavigate && (
                        <button
                            type="button"
                            onClick={onNavigate}
                            aria-label="Tutup menu"
                            className="lg:hidden p-1 text-muted hover:text-primary cursor-pointer"
                        >
                            <X className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                    )}
                </div>

                <div className="px-5 py-3 border-b border-hairline text-[11px]">
                    <p className="uppercase tracking-[0.14em] text-brand font-medium">
                        {isSuperAdmin ? 'Super Admin' : 'Branch Admin'}
                    </p>
                    {!isSuperAdmin && user?.branch_name && (
                        <p className="mt-0.5 text-muted truncate">{user.branch_name}</p>
                    )}
                </div>

                <nav className="p-3 space-y-1 text-xs">
                    {commonLinks.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onNavigate}
                                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[2px] transition-colors ${
                                    active
                                        ? 'bg-primary text-canvas font-medium'
                                        : 'text-primary hover:bg-canvas'
                                }`}
                            >
                                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}

                    {isSuperAdmin && (
                        <>
                            <div className="pt-4 pb-1.5 px-3 text-[10px] uppercase tracking-[0.16em] text-muted font-medium">
                                Manajemen Pusat
                            </div>
                            {superAdminLinks.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onNavigate}
                                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[2px] transition-colors ${
                                            active
                                                ? 'bg-primary text-canvas font-medium'
                                                : 'text-primary hover:bg-canvas'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </>
                    )}
                </nav>
            </div>

            <div className="p-3 border-t border-hairline space-y-1 text-xs">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2 text-muted hover:text-primary hover:bg-canvas rounded-[2px] transition-colors"
                >
                    <span>Lihat Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
                <button
                    type="button"
                    onClick={() => router.post('/logout')}
                    className="w-full flex items-center gap-2 px-3 py-2 text-muted hover:text-brand hover:bg-canvas rounded-[2px] transition-colors cursor-pointer"
                >
                    <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}

export default function Sidebar({ user, mobileOpen = false, onCloseMobile }) {
    const { url } = usePage();

    return (
        <>
            <aside className="hidden lg:block w-60 shrink-0 border-r border-hairline sticky top-0 h-screen">
                <SidebarContent user={user} url={url} />
            </aside>

            {mobileOpen && (
                <div
                    className="fixed inset-0 z-50 lg:hidden flex bg-[#1E1C1A]/50"
                    onClick={onCloseMobile}
                >
                    <aside
                        className="w-64 max-w-[82vw] h-full border-r border-primary"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <SidebarContent user={user} url={url} onNavigate={onCloseMobile} />
                    </aside>
                </div>
            )}
        </>
    );
}
