import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { ArrowLeft } from 'lucide-react';
import useTranslation from '@/Hooks/useTranslation';

const movementSchema = z
    .object({
        type: z.enum(['income', 'expense']),
        category_id: z.string().min(1, 'Selecciona una categoría'),
        income_source_id: z.string().optional(),
        description: z.string().min(3, 'La descripción debe tener al menos 3 caracteres'),
        amount: z.coerce.number().positive('El monto debe ser positivo'),
        payment_method: z.string().min(1, 'Selecciona un método de pago'),
        movement_date: z.string().min(1, 'Selecciona una fecha'),
        notes: z.string().optional(),
    })
    .refine(
        (data) => {
            if (data.type === 'income') {
                return data.income_source_id && data.income_source_id.length > 0;
            }
            return true;
        },
        { message: 'Selecciona una fuente de ingreso', path: ['income_source_id'] },
    );

const inputClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';
const selectClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';

export default function MovementForm({ movement, categories, incomeSources, paymentMethods }) {
    const { t } = useTranslation();
    const isEditing = !!movement;
    const serverErrors = usePage().props.errors || {};

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(movementSchema),
        defaultValues: {
            type: movement?.type || 'expense',
            category_id: movement?.category_id?.toString() || '',
            income_source_id: movement?.income_source_id?.toString() || '',
            description: movement?.description || '',
            amount: movement?.amount ?? '',
            payment_method: movement?.payment_method_id?.toString() || '',
            movement_date: movement?.movement_date
                ? movement.movement_date.split(' ')[0]
                : new Date().toISOString().split('T')[0],
            notes: movement?.notes || '',
        },
    });

    const selectedType = watch('type');

    const filteredCategories =
        categories?.filter((cat) => cat.type === selectedType) || [];

    const onSubmit = (data) => {
        const payload = { ...data };
        if (payload.type === 'expense') {
            delete payload.income_source_id;
        }
        if (isEditing) {
            router.put(route('movements.update', movement.id), payload);
        } else {
            router.post(route('movements.store'), payload);
        }
    };

    const fieldError = (name) =>
        errors[name]?.message || serverErrors[name];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {isEditing ? t('Editar Movimiento') : t('Nuevo Movimiento')}
                </h2>
            }
        >
            <Head title={isEditing ? t('Editar Movimiento') : t('Nuevo Movimiento')} />

            <div className="mx-auto max-w-2xl">
                <Link
                    href={route('movements.index')}
                    className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition"
                >
                    <ArrowLeft className="size-4" />
                    {t('Volver a movimientos')}
                </Link>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 rounded-lg bg-white p-6 ring-1 ring-gray-200"
                >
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
                        <InputLabel value={t('Categoría')} />
                        <select {...register('category_id')} className={selectClass}>
                            <option value="">{t('Selecciona una categoría')}</option>
                            {filteredCategories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={fieldError('category_id')} />
                    </div>

                    {selectedType === 'income' && (
                        <div>
                            <InputLabel value={t('Fuente de Ingreso')} />
                            <select
                                {...register('income_source_id')}
                                className={selectClass}
                            >
                                <option value="">{t('Selecciona una fuente')}</option>
                                {incomeSources?.map((source) => (
                                    <option key={source.id} value={source.id}>
                                        {source.name}
                                    </option>
                                ))}
                            </select>
                            <InputError message={fieldError('income_source_id')} />
                        </div>
                    )}

                    <div>
                        <InputLabel value={t('Descripción')} />
                        <input
                            type="text"
                            {...register('description')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('description')} />
                    </div>

                    <div>
                        <InputLabel value={t('Monto')} />
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            {...register('amount')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('amount')} />
                    </div>

                    <div>
                        <InputLabel value={t('Método de Pago')} />
                        <select {...register('payment_method')} className={selectClass}>
                            <option value="">{t('Selecciona un método')}</option>
                            {paymentMethods?.map((pm) => (
                                <option key={pm.id} value={pm.id}>
                                    {pm.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={fieldError('payment_method')} />
                    </div>

                    <div>
                        <InputLabel value={t('Fecha del Movimiento')} />
                        <input
                            type="date"
                            {...register('movement_date')}
                            className={inputClass}
                        />
                        <InputError message={fieldError('movement_date')} />
                    </div>

                    <div>
                        <InputLabel value={t('Notas (opcional)')} />
                        <textarea
                            {...register('notes')}
                            rows={3}
                            className={inputClass}
                        />
                        <InputError message={fieldError('notes')} />
                    </div>

                    <div className="flex items-center justify-end gap-4">
                        <Link
                            href={route('movements.index')}
                            className="text-sm text-gray-600 hover:text-gray-900 transition"
                        >
                            {t('Cancelar')}
                        </Link>
                        <PrimaryButton disabled={isSubmitting}>
                            {isEditing ? t('Actualizar Movimiento') : t('Guardar Movimiento')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
