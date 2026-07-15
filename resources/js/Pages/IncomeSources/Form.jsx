import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { ArrowLeft } from 'lucide-react';

const incomeSourceSchema = z
    .object({
        name: z.string().min(1, 'El nombre es requerido'),
        type: z.enum(['recurrent', 'variable']),
        amount: z.coerce.number().positive('El monto debe ser positivo').optional(),
        frequency: z.enum(['monthly', 'biweekly', 'weekly']).optional(),
        period_start: z.string().optional(),
        period_end: z.string().optional(),
    })
    .refine(
        (data) => {
            if (data.type === 'recurrent') {
                return data.amount != null && data.amount > 0;
            }
            return true;
        },
        { message: 'El monto es requerido para ingresos recurrentes', path: ['amount'] },
    )
    .refine(
        (data) => {
            if (data.type === 'recurrent') {
                return !!data.frequency;
            }
            return true;
        },
        {
            message: 'Selecciona una frecuencia',
            path: ['frequency'],
        },
    );

const inputClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';
const selectClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5';

const frequencyOptions = (t) => [
    { value: 'monthly', label: t('Mensual') },
    { value: 'biweekly', label: t('Quincenal') },
    { value: 'weekly', label: t('Semanal') },
];

export default function IncomeSourceForm({ incomeSource }) {
    const { t } = useTranslation();
    const isEditing = !!incomeSource;
    const serverErrors = usePage().props.errors || {};

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(incomeSourceSchema),
        defaultValues: {
            name: incomeSource?.name || '',
            type: incomeSource?.type || 'recurrent',
            amount: incomeSource?.amount ?? '',
            frequency: incomeSource?.frequency || 'monthly',
            period_start: incomeSource?.period_start || '',
            period_end: incomeSource?.period_end || '',
        },
    });

    const selectedType = watch('type');

    const onSubmit = (data) => {
        const payload = { ...data };
        if (payload.type === 'variable') {
            delete payload.amount;
            delete payload.frequency;
            delete payload.period_start;
            delete payload.period_end;
        }
        if (isEditing) {
            router.put(route('income-sources.update', incomeSource.id), payload);
        } else {
            router.post(route('income-sources.store'), payload);
        }
    };

    const fieldError = (name) => errors[name]?.message || serverErrors[name];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {isEditing ? t('Editar Fuente de Ingreso') : t('Nueva Fuente de Ingreso')}
                </h2>
            }
        >
            <Head
                title={
                    isEditing
                        ? t('Editar Fuente de Ingreso')
                        : t('Nueva Fuente de Ingreso')
                }
            />

            <div className="mx-auto max-w-2xl">
                <Link
                    href={route('income-sources.index')}
                    className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition"
                >
                    <ArrowLeft className="size-4" />
                    {t('Volver a fuentes de ingreso')}
                </Link>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 rounded-lg bg-white p-6 ring-1 ring-gray-200"
                >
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
                                    value="recurrent"
                                    {...register('type')}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-700">{t('Recurrente')}</span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    value="variable"
                                    {...register('type')}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-700">{t('Variable')}</span>
                            </label>
                        </div>
                        <InputError message={fieldError('type')} />
                    </div>

                    {selectedType === 'recurrent' && (
                        <>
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
                                <InputLabel value={t('Frecuencia')} />
                                <select
                                    {...register('frequency')}
                                    className={selectClass}
                                >
                                    {frequencyOptions(t).map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={fieldError('frequency')} />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                        <InputLabel value={t('Día inicio (1-31)')} />
                                    <input
                                        type="number"
                                        min="1"
                                        max="31"
                                        placeholder="15"
                                        {...register('period_start')}
                                        className={inputClass}
                                    />
                                    <InputError message={fieldError('period_start')} />
                                </div>
                                <div>
                                        <InputLabel value={t('Día fin (1-31)')} />
                                    <input
                                        type="number"
                                        min="1"
                                        max="31"
                                        placeholder="15"
                                        {...register('period_end')}
                                        className={inputClass}
                                    />
                                    <InputError message={fieldError('period_end')} />
                                </div>
                            </div>
                        </>
                    )}

                    <div className="flex items-center justify-end gap-4">
                        <Link
                            href={route('income-sources.index')}
                            className="text-sm text-gray-600 hover:text-gray-900 transition"
                        >
                            {t('Cancelar')}
                        </Link>
                        <PrimaryButton disabled={isSubmitting}>
                            {isEditing ? t('Actualizar') : t('Guardar')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
