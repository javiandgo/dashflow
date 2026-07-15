import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import useTranslation from '@/Hooks/useTranslation';
import { useState } from 'react';
import {
    Settings,
    Palette,
    Tags,
    CreditCard,
    Activity,
    Plus,
    Trash2,
    Gauge,
} from 'lucide-react';

export default function SettingsIndex({ settings }) {
    const { t } = useTranslation();
    const s = settings || {};
    const [newPayment, setNewPayment] = useState('');
    const [newIndicator, setNewIndicator] = useState('');

    const { data, setData, put, processing, errors } = useForm({
        green_threshold: s.green_threshold ?? 75,
        yellow_threshold: s.yellow_threshold ?? 50,
    });

    const saveThresholds = (e) => {
        e.preventDefault();
        put(route('settings.update'), {
            preserveScroll: true,
        });
    };

    const addPayment = () => {
        const val = newPayment.trim();
        if (!val) return;
        router.post(route('settings.payments.store'), { name: val }, {
            preserveScroll: true,
            onSuccess: () => setNewPayment(''),
        });
    };

    const removePayment = (id) => {
        if (confirm(t('¿Eliminar este medio de pago?'))) {
            router.delete(route('settings.payments.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const addIndicator = () => {
        const val = newIndicator.trim();
        if (!val) return;
        router.post(route('settings.indicators.store'), { name: val, type: 'numeric' }, {
            preserveScroll: true,
            onSuccess: () => setNewIndicator(''),
        });
    };

    const removeIndicator = (id) => {
        if (confirm(t('¿Eliminar este indicador personal?'))) {
            router.delete(route('settings.indicators.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const payments = s.payment_methods || [];
    const indicators = s.personal_indicators || [];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Configuración')}</h2>}
        >
            <Head title={t('Configuración')} />

            <div className="mx-auto max-w-3xl space-y-6">
                {/* Thresholds */}
                <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900">
                        <Gauge className="size-5 text-gray-400" />
                        {t('Umbrales')}
                    </h3>
                    <form onSubmit={saveThresholds} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                        <div className="sm:col-span-2">
                            <PrimaryButton disabled={processing}>
                                {t('Guardar Umbrales')}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>

                {/* Categories link */}
                <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-900">
                        <Tags className="size-5 text-gray-400" />
                        {t('Categorías')}
                    </h3>
                    <p className="mb-3 text-sm text-gray-500">{t('Administra las categorías de ingresos y gastos.')}</p>
                    <Link
                        href={route('categories.index')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                    >
                        <Tags className="size-4" />
                        {t('Ir a Categorías')}
                    </Link>
                </div>

                {/* Payment methods */}
                <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900">
                        <CreditCard className="size-5 text-gray-400" />
                        {t('Medios de Pago')}
                    </h3>

                    {payments.length > 0 ? (
                        <ul className="mb-4 space-y-2">
                            {payments.map((pm) => (
                                <li key={pm.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
                                    <span className="text-sm text-gray-700">{pm.name}</span>
                                    <button
                                        onClick={() => removePayment(pm.id)}
                                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-rose-600 transition"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mb-4 text-sm text-gray-400">{t('No hay medios de pago registrados.')}</p>
                    )}

                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={newPayment}
                            onChange={(e) => setNewPayment(e.target.value)}
                            placeholder={t('Nuevo medio de pago...')}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm py-2.5"
                        />
                        <SecondaryButton onClick={addPayment} type="button">
                            <Plus className="size-4" />
                            {t('Agregar')}
                        </SecondaryButton>
                    </div>
                </div>

                {/* Personal indicators */}
                <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900">
                        <Activity className="size-5 text-gray-400" />
                        {t('Indicadores Personales')}
                    </h3>

                    {indicators.length > 0 ? (
                        <ul className="mb-4 space-y-2">
                            {indicators.map((ind) => (
                                <li key={ind.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
                                    <div>
                                        <span className="text-sm text-gray-700">{ind.name}</span>
                                        <span className="ml-2 text-xs text-gray-400 capitalize">({ind.type})</span>
                                    </div>
                                    <button
                                        onClick={() => removeIndicator(ind.id)}
                                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-rose-600 transition"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mb-4 text-sm text-gray-400">{t('No hay indicadores personales configurados.')}</p>
                    )}

                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={newIndicator}
                            onChange={(e) => setNewIndicator(e.target.value)}
                            placeholder={t('Nuevo indicador...')}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm py-2.5"
                        />
                        <SecondaryButton onClick={addIndicator} type="button">
                            <Plus className="size-4" />
                            {t('Agregar')}
                        </SecondaryButton>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
