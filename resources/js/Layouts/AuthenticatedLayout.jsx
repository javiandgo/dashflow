import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import LanguageSwitcher from '@/Components/LanguageSwitcher';
import useTranslation from '@/Hooks/useTranslation';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    LayoutDashboard,
    ArrowRightLeft,
    Wallet,
    Tags,
    Landmark,
    TrendingUp,
    PiggyBank,
    Target,
    Users,
    Calendar,
    Activity,
    DollarSign,
    FileText,
    Settings,
    Menu,
    X,
} from 'lucide-react';

const navigation = [
    { name: 'Dashboard', href: 'dashboard', icon: LayoutDashboard },
    { name: 'Movimientos', href: 'movements.index', icon: ArrowRightLeft },
    { name: 'Ingresos', href: 'income-sources.index', icon: Wallet },
    { name: 'Categorías', href: 'categories.index', icon: Tags },
    { name: 'Deudas', href: 'debts.index', icon: Landmark },
    { name: 'Inversiones', href: 'investments.index', icon: TrendingUp },
    { name: 'Ahorros', href: 'savings.index', icon: PiggyBank },
    { name: 'Objetivos', href: 'objectives.index', icon: Target },
    { name: 'CRM', href: 'crm.index', icon: Users },
    { name: 'Agenda', href: 'agenda.index', icon: Calendar },
    { name: 'Indicadores', href: 'indicators.index', icon: Activity },
    { name: 'Flujo de Caja', href: 'cash-flow.index', icon: DollarSign },
    { name: 'Reportes', href: 'reports.monthly', icon: FileText },
    { name: 'Configuración', href: 'settings.index', icon: Settings },
];

export default function AuthenticatedLayout({ header, children }) {
    const { t } = useTranslation();
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0`}
            >
                <div className="flex h-16 items-center gap-2 px-6 border-b border-gray-200">
                    <Link href={route('dashboard')} className="flex items-center gap-2">
                        <ApplicationLogo className="h-8 w-8 fill-current text-indigo-600" />
                        <span className="text-lg font-bold text-gray-900">{t('DashFlow')}</span>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                    {navigation.map((item) => {
                        const active = route().current(item.href);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={route(item.href)}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                                    active
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`}
                            >
                                <Icon className="size-5 shrink-0" />
                                {t(item.name)}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-gray-200 px-3 py-3">
                    <LanguageSwitcher />
                </div>
            </aside>

            {/* Main area */}
            <div className="lg:pl-64 flex flex-col min-h-screen">
                {/* Top bar */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-white border-b border-gray-200 px-4 sm:px-6">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                    >
                        <Menu className="size-5" />
                    </button>

                    {header && (
                        <div className="hidden sm:block">{header}</div>
                    )}

                    <div className="ml-auto flex items-center gap-4">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition">
                                    <span className="hidden sm:block">{user.name}</span>
                                    <span className="flex size-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>
                                    {t('Perfil')}
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                >
                                    {t('Cerrar Sesión')}
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
