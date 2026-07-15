import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import EmptyState from '@/Components/EmptyState';
import { Plus, Pencil } from 'lucide-react';

const formatMoney = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(value);

export default function IncomeSourcesIndex({ incomeSources }) {
    const { t } = useTranslation();
    const { flash } = usePage().props;
    const handleToggleActive = (source) => {
        router.put(route('income-sources.update', source.id), {
            is_active: !source.is_active,
        });
    };

    const columns = [
        { header: t('Nombre'), accessorKey: 'name' },
        {
            header: t('Tipo'),
            accessorFn: (row) => row.type,
            id: 'type',
            cell: ({ getValue }) => {
                const type = getValue();
                return (
                    <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            type === 'recurrent'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                        }`}
                    >
                        {type === 'recurrent' ? t('Recurrente') : t('Variable')}
                    </span>
                );
            },
        },
        {
            header: t('Monto'),
            accessorKey: 'amount',
            cell: ({ getValue }) => (
                <span className="font-medium tabular-nums">
                    {getValue() ? formatMoney(getValue()) : '—'}
                </span>
            ),
        },
        {
            header: t('Frecuencia'),
            accessorFn: (row) => {
                if (!row.frequency) return '—';
                const labels = {
                    monthly: t('Mensual'),
                    biweekly: t('Quincenal'),
                    weekly: t('Semanal'),
                };
                return labels[row.frequency] || row.frequency;
            },
            id: 'frequency',
        },
        {
            header: t('Periodo'),
            accessorFn: (row) => {
                if (row.period_start && row.period_end) {
                    return `${row.period_start} - ${row.period_end}`;
                }
                return '—';
            },
            id: 'period',
        },
        {
            header: t('Activo'),
            accessorKey: 'is_active',
            cell: ({ row }) => (
                <button
                    onClick={() => handleToggleActive(row.original)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                        row.original.is_active
                            ? 'bg-indigo-600'
                            : 'bg-gray-200'
                    }`}
                    role="switch"
                    aria-checked={row.original.is_active}
                >
                    <span
                        className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                            row.original.is_active ? 'translate-x-5' : 'translate-x-0'
                        }`}
                    />
                </button>
            ),
        },
        {
            header: t('Acciones'),
            id: 'actions',
            cell: ({ row }) => (
                <Link
                    href={route('income-sources.edit', row.original.id)}
                    className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                >
                    <Pencil className="size-4" />
                </Link>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {t('Fuentes de Ingreso')}
                </h2>
            }
        >
            <Head title={t('Fuentes de Ingreso')} />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                    {flash.success}
                </div>
            )}

            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                    {t('Administra tus fuentes de ingreso recurrentes y variables')}
                </p>
                <Link
                    href={route('income-sources.create')}
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition"
                >
                    <Plus className="size-4" />
                    {t('Nueva fuente')}
                </Link>
            </div>

            <div className="rounded-lg bg-white ring-1 ring-gray-200">
                {incomeSources?.length > 0 ? (
                    <DataTable columns={columns} data={incomeSources} />
                ) : (
                    <EmptyState
                        title={t('Sin fuentes de ingreso')}
                        description={t('Crea tu primera fuente de ingreso para empezar a registrar.')}
                        action={
                            <Link
                                href={route('income-sources.create')}
                                className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition"
                            >
                                <Plus className="size-4" />
                                {t('Nueva fuente')}
                            </Link>
                        }
                    />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
