import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import KPICard from '@/Components/KPICard';
import EmptyState from '@/Components/EmptyState';
import PrimaryButton from '@/Components/PrimaryButton';
import { PiggyBank, Plus, Pencil, Trash2, Target, CalendarDays } from 'lucide-react';
import { differenceInDays } from 'date-fns';
import useTranslation from '@/Hooks/useTranslation';

const fmt = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(v)
        : '—';

export default function SavingIndex({ savings }) {
    const { t } = useTranslation();
    const totalTarget = savings.reduce((s, g) => s + Number(g.target_amount), 0);
    const totalCurrent = savings.reduce((s, g) => s + Number(g.current_amount), 0);
    const overallProgress = totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Ahorros')}</h2>
                    <Link href={route('savings.create')}>
                        <PrimaryButton>
                            <Plus className="mr-1 size-4" />
                            {t('Nueva meta')}
                        </PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title={t('Ahorros')} />

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <KPICard
                    title={t('Meta Total')}
                    value={fmt(totalTarget)}
                    icon={PiggyBank}
                    color="indigo"
                />
                <KPICard
                    title={t('Ahorrado')}
                    value={fmt(totalCurrent)}
                    icon={PiggyBank}
                    color="emerald"
                />
                <KPICard
                    title={t('Progreso Global')}
                    value={`${overallProgress.toFixed(1)}%`}
                    icon={PiggyBank}
                    color="blue"
                />
            </div>

            {savings.length === 0 ? (
                <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    <EmptyState
                        title={t('Sin metas de ahorro')}
                        description={t('Crea tu primera meta de ahorro para empezar.')}
                        action={
                            <Link href={route('savings.create')}>
                                <PrimaryButton>
                                    <Plus className="mr-1 size-4" />
                                    {t('Nueva meta')}
                                </PrimaryButton>
                            </Link>
                        }
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
                    {savings.map((goal) => {
                        const pct =
                            Number(goal.target_amount) > 0
                                ? Math.min((Number(goal.current_amount) / Number(goal.target_amount)) * 100, 100)
                                : 0;
                        const daysRemaining = goal.target_date
                            ? differenceInDays(new Date(goal.target_date), new Date())
                            : null;

                        return (
                            <div
                                key={goal.id}
                                className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs"
                            >
                                <div className="mb-4 flex items-start justify-between">
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900">
                                            {goal.name}
                                        </h3>
                                        <p className="mt-0.5 text-sm text-gray-500">
                                            {t('Meta')}: {fmt(goal.target_amount)}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Link
                                            href={route('savings.edit', goal.id)}
                                            className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                                        >
                                            <Pencil className="size-4" />
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (confirm(t('¿Eliminar esta meta?'))) {
                                                    router.delete(route('savings.destroy', goal.id));
                                                }
                                            }}
                                            className="rounded p-1 text-gray-400 hover:text-red-600 transition"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <div className="mb-1 flex items-center justify-between text-sm">
                                        <span className="text-gray-500">{t('Progreso')}</span>
                                        <span className="font-medium text-gray-700">{pct.toFixed(1)}%</span>
                                    </div>
                                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full rounded-full bg-emerald-500 transition-all"
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-1 text-gray-500">
                                        <CalendarDays className="size-4" />
                                        <span>
                                            {daysRemaining !== null
                                                ? daysRemaining >= 0
                                                    ? `${daysRemaining} ${t('días restantes')}`
                                                    : t('Vencida')
                                                : t('Sin fecha')}
                                        </span>
                                    </div>
                                    <span className="font-medium text-gray-900">
                                        {fmt(goal.current_amount)}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </AuthenticatedLayout>
    );
}
