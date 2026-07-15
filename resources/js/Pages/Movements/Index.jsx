import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import MonthlySelector from '@/Components/MonthlySelector';
import { format } from 'date-fns';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import useTranslation from '@/Hooks/useTranslation';

const formatMoney = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(value);

export default function MovementsIndex({ movements, categories, paymentMethods, filters = {} }) {
    const { t } = useTranslation();
    const { data, meta, links } = movements;

    const handleDelete = (id) => {
        if (window.confirm(t('¿Eliminar este movimiento?'))) {
            router.delete(route('movements.destroy', id));
        }
    };

    const applyFilter = (key, value) => {
        router.get(route('movements.index'), { ...filters, [key]: value, month: filters.month }, { preserveState: true });
    };

    const typeOptions = [
        { value: '', label: t('Todos') },
        { value: 'income', label: t('Ingreso') },
        { value: 'expense', label: t('Gasto') },
    ];

    const columns = [
        {
            header: t('Fecha'),
            accessorFn: (row) => format(new Date(row.movement_date), 'dd/MM/yyyy'),
            id: 'movement_date',
        },
        {
            header: t('Tipo'),
            accessorFn: (row) => row.type,
            id: 'type',
            cell: ({ getValue }) => {
                const type = getValue();
                return (
                    <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            type === 'income'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                        }`}
                    >
                        {type === 'income' ? t('Ingreso') : t('Gasto')}
                    </span>
                );
            },
        },
        {
            header: t('Categoría'),
            accessorFn: (row) => row.category?.name ?? '—',
            id: 'category_name',
        },
        {
            header: t('Descripción'),
            accessorKey: 'description',
        },
        {
            header: t('Monto'),
            accessorKey: 'amount',
            cell: ({ getValue }) => (
                <span className="font-medium tabular-nums">{formatMoney(getValue())}</span>
            ),
        },
        {
            header: t('Método de Pago'),
            accessorFn: (row) => row.payment_method?.name ?? '—',
            id: 'payment_method',
        },
        {
            header: t('Acciones'),
            id: 'actions',
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={route('movements.edit', row.original.id)}
                        className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                    >
                        <Pencil className="size-4" />
                    </Link>
                    <button
                        onClick={() => handleDelete(row.original.id)}
                        className="rounded p-1 text-gray-400 hover:text-rose-600 transition"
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
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {t('Movimientos')}
                </h2>
            }
        >
            <Head title={t('Movimientos')} />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                    <MonthlySelector
                        selectedMonth={filters.month}
                        onChange={(month) => {
                            router.get(
                                route('movements.index'),
                                { ...filters, month },
                                { preserveState: true },
                            );
                        }}
                    />

                    <select
                        value={filters.type || ''}
                        onChange={(e) => applyFilter('type', e.target.value)}
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                    >
                        {typeOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>

                    <select
                        value={filters.category_id || ''}
                        onChange={(e) => applyFilter('category_id', e.target.value)}
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                    >
                        <option value="">{t('Todas las categorías')}</option>
                        {categories?.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <Link
                    href={route('movements.create')}
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition"
                >
                    <Plus className="size-4" />
                    {t('Nuevo movimiento')}
                </Link>
            </div>

            <div className="rounded-lg bg-white ring-1 ring-gray-200">
                <DataTable columns={columns} data={data} />

                {meta && meta.last_page > 1 && (
                    <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
                        <p className="text-sm text-gray-600">
                            {t('Mostrando :from–:to de :total', { from: meta.from, to: meta.to, total: meta.total })}
                        </p>
                        <div className="flex gap-1">
                            {meta.links?.map((link, i) => {
                                if (!link.url) return null;
                                const label = link.label.includes('Anterior')
                                    ? '‹'
                                    : link.label.includes('Siguiente')
                                      ? '›'
                                      : link.label;
                                return (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        preserveState
                                        className={`inline-flex items-center justify-center rounded-md px-3 py-1 text-sm ${
                                            link.active
                                                ? 'bg-indigo-600 text-white'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                        dangerouslySetInnerHTML={
                                            label.includes('‹') || label.includes('›')
                                                ? undefined
                                                : { __html: label }
                                        }
                                    >
                                        {label.includes('‹') || label.includes('›')
                                            ? label
                                            : null}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
