import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
    { to: '/', label: 'Dashboard', icon: GridIcon },
    { to: '/shipment/new', label: 'New Shipment', icon: PlusIcon },
    { to: '/receive', label: 'Receive', icon: ScanIcon },
];

const PAGE_TITLES: Record<string, string> = {
    '/': 'Operations Dashboard',
    '/shipment/new': 'Create Shipment',
    '/receive': 'Inward Receiving',
};

export default function AppShell() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const pageTitle =
        PAGE_TITLES[location.pathname] ||
        (location.pathname.startsWith('/shipment/') ? 'Shipment Detail' : 'DP Unit');

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-bg-primary">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/60 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 w-[220px] bg-bg-panel border-r border-border flex flex-col
          transform transition-transform duration-200 ease-in-out
          lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo area */}
                <div className="flex items-center h-[52px] px-4 border-b border-border shrink-0">
                    <div className="flex items-center gap-2.5">
                        <img src="/logo.png" alt="Farm Made Foods" className="w-9 h-9 object-contain" />
                        <div>
                            <div className="text-[13px] font-semibold text-text-primary leading-none">Farm Made</div>
                            <div className="text-[10px] text-text-muted leading-none mt-1">Egg Traceability</div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4">
                    <div className="text-[10px] font-medium text-text-muted uppercase tracking-widest px-3 mb-2">
                        Navigation
                    </div>
                    <div className="space-y-0.5">
                        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={to === '/'}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2 text-[13px] rounded-sm transition-colors
                  ${isActive
                                        ? 'bg-accent/10 text-accent font-medium border-l-2 border-accent -ml-px'
                                        : 'text-text-secondary hover:bg-bg-panel-hover hover:text-text-primary'
                                    }`
                                }
                            >
                                <Icon />
                                {label}
                            </NavLink>
                        ))}
                    </div>
                </nav>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-border shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-[10px] text-text-muted">System Online</span>
                    </div>
                    <div className="text-[10px] text-text-muted mt-1">v1.0.0 — Farm Operations</div>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                {/* Top bar */}
                <header className="flex items-center justify-between h-[52px] px-6 bg-bg-panel border-b border-border shrink-0">
                    <div className="flex items-center">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden mr-4 p-1.5 text-text-secondary hover:text-text-primary rounded-sm hover:bg-bg-panel-hover transition-colors"
                        >
                            <MenuIcon />
                        </button>
                        <div>
                            <h1 className="text-[15px] font-semibold text-text-primary leading-none">
                                {pageTitle}
                            </h1>
                            <p className="text-[10px] text-text-muted mt-0.5">DP Unit — Egg Traceability System</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-text-muted">
                            <ClockIcon />
                            <span>{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                        </div>
                        <div className="w-px h-5 bg-border hidden sm:block" />
                        <div className="w-7 h-7 rounded-sm bg-border-light flex items-center justify-center">
                            <span className="text-[10px] font-medium text-text-secondary">OP</span>
                        </div>
                    </div>
                </header>

                {/* Page content — full stretch */}
                <main className="flex-1 overflow-y-auto">
                    <div className="p-5 lg:p-6 h-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}

/* Inline SVG icons */
function GridIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1.5" y="1.5" width="5" height="5" rx="0.5" />
            <rect x="9.5" y="1.5" width="5" height="5" rx="0.5" />
            <rect x="1.5" y="9.5" width="5" height="5" rx="0.5" />
            <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
        </svg>
    );
}

function PlusIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="8" y1="3" x2="8" y2="13" />
            <line x1="3" y1="8" x2="13" y2="8" />
        </svg>
    );
}

function ScanIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1.5 5V2.5a1 1 0 011-1H5" />
            <path d="M11 1.5h2.5a1 1 0 011 1V5" />
            <path d="M14.5 11v2.5a1 1 0 01-1 1H11" />
            <path d="M5 14.5H2.5a1 1 0 01-1-1V11" />
            <line x1="1.5" y1="8" x2="14.5" y2="8" />
        </svg>
    );
}

function MenuIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="3" y1="5" x2="17" y2="5" />
            <line x1="3" y1="10" x2="17" y2="10" />
            <line x1="3" y1="15" x2="17" y2="15" />
        </svg>
    );
}

function ClockIcon() {
    return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="6" cy="6" r="4.5" />
            <path d="M6 3.5V6l2 1" />
        </svg>
    );
}
