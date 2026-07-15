import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import KPICard from '@/Components/KPICard';
import EmptyState from '@/Components/EmptyState';
import PrimaryButton from '@/Components/PrimaryButton';
import { TrendingUp, Plus, Pencil, Trash2 } from 'lucide-react';
import useTranslation from '@/Hooks/useTranslation';

const fmt = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(v)
        : '—';

const fmtPct = (v) => (v != null ? `${Number(v).toFixed(2)}%` : '—');

export default function InvestmentIndex({ investments }) {
    const { t } = useTranslation();
    const totalInvested = investments.reduce((s, inv) => s + Number(inv.initial_amount), 0);
    const totalCurrent = investments.reduce((s, inv) => s + Number(inv.current_amount), 0);
    const overallReturn =
        totalInvested > 0 ? ((totalCurrent - totalInvested) / totalInvested) * 100 : 0;

    const columns = [
        { header: t('Nombre'), accessorKey: 'name' },
        {
            header: t('Tipo'),
            accessorKey: 'type',
            cell: ({ getValue }) => (
                <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                    {getValue()}
                </span>
            ),
        },
        {
            header: t('Monto Inicial'),
            accessorKey: 'initial_amount',
            cell: ({ getValue }) => fmt(getValue()),
        },
        {
            header: t('Valor Actual'),
            accessorKey: 'current_amount',
            cell: ({ getValue }) => fmt(getValue()),
        },
        {
            header: t('Rendimiento'),
            accessorKey: 'estimated_return',
            cell: ({ getValue }) => (
                <span className={`font-medium ${Number(getValue()) >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {fmtPct(getValue())}
                </span>
            ),
        },
        {
            header: t('Acciones'),
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={route('investments.edit', row.original.id)}
                        className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                    >
                        <Pencil className="size-4" />
                    </Link>
                    <button
                        onClick={() => {
                            if (confirm(t('¿Eliminar esta inversión?'))) {
                                router.delete(route('investments.destroy', row.original.id));
                            }
                        }}
                        className="rounded p-1 text-gray-400 hover:text-red-600 transition"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Inversiones')}</h2>
                    <Link href={route('investments.create')}>
                        <PrimaryButton>
                            <Plus className="mr-1 size-4" />
                            {t('Nueva inversión')}
                        </PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title={t('Inversiones')} />

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <KPICard
                    title={t('Total Invertido')}
                    value={fmt(totalInvested)}
                    icon={TrendingUp}
                    color="indigo"
                />
                <KPICard
                    title={t('Valor Actual')}
                    value={fmt(totalCurrent)}
                    icon={TrendingUp}
                    color="emerald"
                />
                <KPICard
                    title={t('Rendimiento Global')}
                    value={fmtPct(overallReturn)}
                    icon={TrendingUp}
                    color={overallReturn >= 0 ? 'emerald' : 'rose'}
                />
            </div>

            <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                {investments.length === 0 ? (
                    <EmptyState
                        title={t('Sin inversiones registradas')}
                        description={t('Añade tu primera inversión para hacer seguimiento.')}
                        action={
                            <Link href={route('investments.create')}>
                                <PrimaryButton>
                                    <Plus className="mr-1 size-4" />
                                    {t('Nueva inversión')}
                                </PrimaryButton>
                            </Link>
                        }
                    />
                ) : (
                    <DataTable columns={columns} data={investments} />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
