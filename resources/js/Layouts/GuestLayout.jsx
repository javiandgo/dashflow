import useTranslation from '@/Hooks/useTranslation';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    const { t } = useTranslation();
    return (
        <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 px-4 py-12 sm:px-6 lg:px-8">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="relative w-full max-w-md">
                <div className="mb-8 text-center">
                    <Link href="/" className="inline-flex items-center gap-3">
                        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="64" height="64" rx="14" fill="#fff" />
                            <path d="M18 20h8v24h-8V20zM28 14h8v30h-8V14zM38 26h8v18h-8V26z" fill="#4f46e5" opacity=".9" />
                            <circle cx="48" cy="16" r="6" fill="#22c55e" stroke="#fff" stroke-width="2" />
                        </svg>
                        <span className="text-2xl font-bold tracking-tight text-white">{t('DashFlow')}</span>
                    </Link>
                    <p className="mt-2 text-sm text-indigo-200">{t('Panel de Control Financiero Personal')}</p>
                </div>

                <div className="rounded-xl bg-white/95 p-8 shadow-2xl backdrop-blur-sm ring-1 ring-white/20">
                    {children}
                </div>
            </div>
        </div>
    );
}
