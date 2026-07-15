import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import useTranslation from '@/Hooks/useTranslation';

export default function ObjectiveForm({ objective }) {
    const { t } = useTranslation();
    const isEditing = !!objective;

    const metricTypes = [
        { value: 'ahorro', label: t('Ahorro') },
        { value: 'reduccion_deuda', label: t('Reducción de Deuda') },
        { value: 'patrimonio', label: t('Patrimonio') },
        { value: 'clientes', label: t('Clientes') },
        { value: 'mrr', label: t('MRR') },
        { value: 'otros', label: t('Otros') },
    ];

    const periodTypes = [
        { value: 'mensual', label: t('Mensual') },
        { value: 'trimestral', label: t('Trimestral') },
        { value: 'anual', label: t('Anual') },
    ];
    const { data, setData, post, put, processing, errors } = useForm({
        name: objective?.name || '',
        metric_type: objective?.metric_type || 'ahorro',
        target_value: objective?.target_value || '',
        current_value: objective?.current_value || '',
        period_type: objective?.period_type || 'mensual',
        start_date: objective?.start_date || '',
        end_date: objective?.end_date || '',
        green_threshold: objective?.green_threshold || 75,
        yellow_threshold: objective?.yellow_threshold || 50,
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('objectives.update', objective.id));
        } else {
            post(route('objectives.store'));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{isEditing ? t('Editar Objetivo') : t('Nuevo Objetivo')}</h2>}
        >
            <Head title={isEditing ? t('Editar Objetivo') : t('Nuevo Objetivo')} />

            <div className="mx-auto max-w-2xl">
                <form onSubmit={submit} className="space-y-6 rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    {/* Name */}
                    <div>
                        <InputLabel htmlFor="name" value={t('Nombre')} />
                        <TextInput id="name" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 block w-full" required />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    {/* Metric Type */}
                    <div>
                        <InputLabel htmlFor="metric_type" value={t('Tipo de Métrica')} />
                        <select
                            id="metric_type"
                            name="metric_type"
                            value={data.metric_type}
                            onChange={(e) => setData('metric_type', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        >
                            {metricTypes.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <InputError message={errors.metric_type} className="mt-2" />
                    </div>

                    {/* Target & Current values */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <InputLabel htmlFor="target_value" value={t('Valor Meta')} />
                            <TextInput id="target_value" name="target_value" type="number" step="any" value={data.target_value} onChange={(e) => setData('target_value', e.target.value)} className="mt-1 block w-full" required />
                            <InputError message={errors.target_value} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="current_value" value={t('Valor Actual')} />
                            <TextInput id="current_value" name="current_value" type="number" step="any" value={data.current_value} onChange={(e) => setData('current_value', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.current_value} className="mt-2" />
                        </div>
                    </div>

                    {/* Period Type */}
                    <div>
                        <InputLabel htmlFor="period_type" value={t('Período')} />
                        <select
                            id="period_type"
                            name="period_type"
                            value={data.period_type}
                            onChange={(e) => setData('period_type', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        >
                            {periodTypes.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <InputError message={errors.period_type} className="mt-2" />
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <InputLabel htmlFor="start_date" value={t('Fecha Inicio')} />
                            <TextInput id="start_date" name="start_date" type="date" value={data.start_date} onChange={(e) => setData('start_date', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.start_date} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="end_date" value={t('Fecha Fin')} />
                            <TextInput id="end_date" name="end_date" type="date" value={data.end_date} onChange={(e) => setData('end_date', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.end_date} className="mt-2" />
                        </div>
                    </div>

                    {/* Thresholds */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <InputLabel htmlFor="green_threshold" value={t('Umbral Verde (%)')} />
                            <TextInput id="green_threshold" name="green_threshold" type="number" min="0" max="100" value={data.green_threshold} onChange={(e) => setData('green_threshold', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.green_threshold} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="yellow_threshold" value={t('Umbral Amarillo (%)')} />
                            <TextInput id="yellow_threshold" name="yellow_threshold" type="number" min="0" max="100" value={data.yellow_threshold} onChange={(e) => setData('yellow_threshold', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.yellow_threshold} className="mt-2" />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Link href={route('objectives.index')}>
                            <SecondaryButton type="button">{t('Cancelar')}</SecondaryButton>
                        </Link>
                        <PrimaryButton disabled={processing}>
                            {isEditing ? t('Actualizar') : t('Crear Objetivo')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
