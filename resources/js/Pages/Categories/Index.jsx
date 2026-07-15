import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import useTranslation from '@/Hooks/useTranslation';

const categorySchema = z.object({
    name: z.string().min(1, 'El nombre es requerido'),
    type: z.enum(['income', 'expense']),
    budget_amount: z.coerce.number().min(0, 'No puede ser negativo').optional(),
    sort_order: z.coerce.number().int().min(0).optional(),
});

const inputClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';
const selectClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';

export default function CategoriesIndex({ categories }) {
    const { t } = useTranslation();
    const serverErrors = usePage().props.errors || {};
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(categorySchema),
        defaultValues: { name: '', type: 'expense', budget_amount: '', sort_order: '' },
    });

    useEffect(() => {
        if (editingCategory) {
            reset({
                name: editingCategory.name || '',
                type: editingCategory.type || 'expense',
                budget_amount: editingCategory.budget_amount ?? '',
                sort_order: editingCategory.sort_order ?? '',
            });
        } else {
            reset({ name: '', type: 'expense', budget_amount: '', sort_order: '' });
        }
    }, [editingCategory, reset]);

    const openCreate = () => {
        setEditingCategory(null);
        setModalOpen(true);
    };

    const openEdit = (category) => {
        setEditingCategory(category);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingCategory(null);
    };

    const onSubmit = (data) => {
        const payload = { ...data };
        if (!payload.budget_amount) delete payload.budget_amount;
        if (payload.sort_order === '' || payload.sort_order == null)
            delete payload.sort_order;

        if (editingCategory) {
            router.put(route('categories.update', editingCategory.id), payload, {
                onSuccess: () => closeModal(),
            });
        } else {
            router.post(route('categories.store'), payload, {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = (id) => {
        if (window.confirm(t('¿Eliminar esta categoría?'))) {
            router.delete(route('categories.destroy', id));
        }
    };

    const fieldError = (name) => errors[name]?.message || serverErrors[name];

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
            header: t('Presupuesto'),
            accessorKey: 'budget_amount',
            cell: ({ getValue }) => {
                const val = getValue();
                return val
                    ? new Intl.NumberFormat('es-CO', {
                          style: 'currency',
                          currency: 'COP',
                      }).format(val)
                    : '—';
            },
        },
        {
            header: t('Orden'),
            accessorKey: 'sort_order',
            cell: ({ getValue }) => getValue() ?? '—',
        },
        {
            header: t('Acciones'),
            id: 'actions',
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => openEdit(row.original)}
                        className="rounded p-1 text-gray-400 hover:text-indigo-600 transition"
                    >
                        <Pencil className="size-4" />
                    </button>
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
                    {t('Categorías')}
                </h2>
            }
        >
            <Head title={t('Categorías')} />

            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                    {t('Gestiona las categorías de ingresos y gastos')}
                </p>
                <button
                    onClick={openCreate}
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition"
                >
                    <Plus className="size-4" />
                    {t('Nueva categoría')}
                </button>
            </div>

            <div className="rounded-lg bg-white ring-1 ring-gray-200">
                <DataTable columns={columns} data={categories || []} />
            </div>

            <Modal show={modalOpen} onClose={closeModal} maxWidth="lg">
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
                    <h3 className="text-lg font-semibold text-gray-900">
                        {editingCategory ? t('Editar categoría') : t('Nueva categoría')}
                    </h3>

                    <div>
                        <InputLabel value={t('Nombre')} />
                        <input
                            type="text"
                            {...register('name')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('name')} />
                    </div>

                    <div>
                        <InputLabel value={t('Tipo')} />
                        <div className="mt-2 flex gap-4">
                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    value="expense"
                                    {...register('type')}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-700">{t('Gasto')}</span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    value="income"
                                    {...register('type')}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-700">{t('Ingreso')}</span>
                            </label>
                        </div>
                        <InputError message={fieldError('type')} />
                    </div>

                    <div>
                        <InputLabel value={t('Monto presupuestado')} />
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            {...register('budget_amount')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('budget_amount')} />
                    </div>

                    <div>
                        <InputLabel value={t('Orden')} />
                        <input
                            type="number"
                            min="0"
                            {...register('sort_order')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('sort_order')} />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <SecondaryButton type="button" onClick={closeModal}>
                            {t('Cancelar')}
                        </SecondaryButton>
                        <PrimaryButton disabled={isSubmitting}>
                            {editingCategory ? t('Actualizar') : t('Crear')}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
