import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    IconDashboard,
    IconServer,
    IconSettings,
    IconKey,
    IconAlertTriangle,
    IconMenu2,
    IconX,
    IconSun,
    IconMoon,
} from '@tabler/icons-react';
import useTheme from '../hooks/useTheme';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const { isDark, actions } = useTheme();

    const navigation = [
        // { name: '儀表板', href: '/dashboard', icon: IconDashboard },
        { name: '設備管理', href: '/devices', icon: IconServer },
        // { name: '服務管理', href: '/services', icon: IconSettings },
        // { name: '帳密管理', href: '/credentials', icon: IconKey },
        // { name: 'Port 衝突', href: '/conflicts', icon: IconAlertTriangle },
    ];

    const isActive = href => {
        if (href === '/dashboard' && location.pathname === '/') return true;
        return location.pathname.startsWith(href);
    };

    return (
        <div className="drawer lg:drawer-open">
            <input
                id="drawer-toggle"
                type="checkbox"
                className="drawer-toggle"
                checked={sidebarOpen}
                onChange={e => setSidebarOpen(e.target.checked)}
            />

            {/* Main content */}
            <div className="drawer-content flex flex-col">
                {/* Top navbar */}
                <div className="navbar bg-base-100 shadow-sm lg:hidden">
                    <div className="flex-none">
                        <label
                            htmlFor="drawer-toggle"
                            className="btn btn-square btn-ghost"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            {sidebarOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
                        </label>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-bold">AdminPanelX</h1>
                    </div>
                    <div className="flex-none">
                        <button
                            className="btn btn-ghost btn-circle btn-sm ml-2 theme-toggle-btn"
                            onClick={actions.toggleTheme}
                            title={isDark ? '切換到淺色主題' : '切換到深色主題'}
                        >
                            {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
                        </button>
                    </div>
                </div>

                {/* Main content area */}
                <main className="flex-1 p-4 lg:p-6">{children}</main>
            </div>

            {/* Sidebar */}
            <div className="drawer-side">
                <label
                    htmlFor="drawer-toggle"
                    className="drawer-overlay"
                    onClick={() => setSidebarOpen(false)}
                ></label>

                <aside className="min-h-full w-64 bg-base-200">
                    {/* Logo */}
                    <div className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-primary">AdminPanelX</h1>
                                <p className="text-sm text-base-content/70">設備與服務管理平台</p>
                            </div>
                            <button
                                className="btn btn-ghost btn-circle btn-sm ml-2 theme-toggle-btn"
                                onClick={actions.toggleTheme}
                                title={isDark ? '切換到淺色主題' : '切換到深色主題'}
                            >
                                {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="mt-4">
                        <ul className="menu p-2 space-y-1">
                            {navigation.map(item => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.name}>
                                        <Link
                                            to={item.href}
                                            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                                                isActive(item.href)
                                                    ? 'bg-primary text-primary-content'
                                                    : 'hover:bg-base-300'
                                            }`}
                                            onClick={() => setSidebarOpen(false)}
                                        >
                                            <Icon size={20} />
                                            <span>{item.name}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Footer */}
                    <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-xs text-base-content/50 text-center">
                            © 2024 AdminPanelX
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Layout;
