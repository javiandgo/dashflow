import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import KPICard from '@/Components/KPICard';
import EmptyState from '@/Components/EmptyState';
import PrimaryButton from '@/Components/PrimaryButton';
import { Landmark, Plus, Pencil, Trash2 } from 'lucide-react';

const fmt = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(v)
        : '—';

const fmtPct = (v) => (v != null ? `${Number(v).toFixed(2)}%` : '—');

export default function DebtIndex({ debts }) {
    const { t } = useTranslation();
    const totalDebt = debts.reduce((s, d) => s + Number(d.current_balance), 0);
    const totalMonthly = debts.reduce((s, d) => s + Number(d.monthly_payment), 0);
    const avgRate =
        debts.length > 0
            ? debts.reduce((s, d) => s + Number(d.interest_rate), 0) / debts.length
            : 0;

    const columns = [
        { header: t('Acreedor'), accessorKey: 'creditor' },
        {
            header: t('Saldo Inicial'),
            accessorKey: 'initial_balance',
            cell: ({ getValue }) => fmt(getValue()),
        },
        {
            header: t('Saldo Actual'),
            accessorKey: 'current_balance',
            cell: ({ getValue }) => fmt(getValue()),
        },
        {
            header: t('Tasa %'),
            accessorKey: 'interest_rate',
            cell: ({ getValue }) => fmtPct(getValue()),
        },
        {
            header: t('Pago Mensual'),
            accessorKey: 'monthly_payment',
            cell: ({ getValue }) => fmt(getValue()),
        },
        {
            header: t('Tipo'),
            accessorKey: 'payment_type',
            cell: ({ getValue }) =>
                getValue() === 'fija' ? (
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">{t('Fija')}</span>
                ) : (
                    <span className="inline-flex items-center rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-700">{t('Variable')}</span>
                ),
        },
        {
            header: t('Progreso'),
            accessorKey: 'progress',
            cell: ({ row }) => {
                const ib = Number(row.original.initial_balance);
                const cb = Number(row.original.current_balance);
                const pct = ib > 0 ? Math.min(((ib - cb) / ib) * 100, 100) : 0;
                return (
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                            <div
                                className="h-full rounded-full bg-indigo-500 transition-all"
                                style={{ width: `${pct}%` }}
                            />
                        </div>
                        <span className="text-xs text-gray-500">{pct.toFixed(0)}%</span>
                    </div>
                );
            },
        },
        {
            header: t('Acciones'),
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={route('debts.edit', row.original.id)}
                        className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                    >
                        <Pencil className="size-4" />
                    </Link>
                    <button
                        onClick={() => {
                            if (confirm(t('¿Eliminar esta deuda?'))) {
                                router.delete(route('debts.destroy', row.original.id));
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
                    <h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Deudas')}</h2>
                    <Link href={route('debts.create')}>
                        <PrimaryButton>
                            <Plus className="mr-1 size-4" />
                            {t('Nueva deuda')}
                        </PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title={t('Deudas')} />

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <KPICard
                    title={t('Deuda Total')}
                    value={fmt(totalDebt)}
                    icon={Landmark}
                    color="amber"
                />
                <KPICard
                    title={t('Pagos Mensuales')}
                    value={fmt(totalMonthly)}
                    icon={Landmark}
                    color="rose"
                />
                <KPICard
                    title={t('Tasa Promedio')}
                    value={fmtPct(avgRate)}
                    icon={Landmark}
                    color="blue"
                />
            </div>

            <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                {debts.length === 0 ? (
                    <EmptyState
                        title={t('Sin deudas registradas')}
                        description={t('Añade tu primera deuda para comenzar el seguimiento.')}
                        action={
                            <Link href={route('debts.create')}>
                                <PrimaryButton>
                                    <Plus className="mr-1 size-4" />
                                    {t('Nueva deuda')}
                                </PrimaryButton>
                            </Link>
                        }
                    />
                ) : (
                    <DataTable columns={columns} data={debts} />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
