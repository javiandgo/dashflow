import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function DebtForm({ debt }) {
    const { t } = useTranslation();
    const isEdit = !!debt;
    const { data, setData, post, put, processing, errors } = useForm({
        creditor: debt?.creditor ?? '',
        initial_balance: debt?.initial_balance ?? '',
        current_balance: debt?.current_balance ?? '',
        interest_rate: debt?.interest_rate ?? '',
        monthly_payment: debt?.monthly_payment ?? '',
        payment_type: debt?.payment_type ?? 'fija',
        start_date: debt?.start_date ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route('debts.update', debt.id));
        } else {
            post(route('debts.store'));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {isEdit ? t('Editar deuda') : t('Nueva deuda')}
                </h2>
            }
        >
            <Head title={isEdit ? t('Editar deuda') : t('Nueva deuda')} />

            <div className="mx-auto max-w-2xl">
                <form onSubmit={submit} className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs space-y-6">
                    <div>
                        <InputLabel htmlFor="creditor" value={t('Acreedor')} />
                        <TextInput
                            id="creditor"
                            type="text"
                            name="creditor"
                            value={data.creditor}
                            className="mt-1 block w-full"
                            onChange={(e) => setData('creditor', e.target.value)}
                        />
                        <InputError message={errors.creditor} className="mt-2" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="initial_balance" value={t('Saldo Inicial')} />
                            <TextInput
                                id="initial_balance"
                                type="number"
                                step="0.01"
                                name="initial_balance"
                                value={data.initial_balance}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('initial_balance', e.target.value)}
                            />
                            <InputError message={errors.initial_balance} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="current_balance" value={t('Saldo Actual')} />
                            <TextInput
                                id="current_balance"
                                type="number"
                                step="0.01"
                                name="current_balance"
                                value={data.current_balance}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('current_balance', e.target.value)}
                            />
                            <InputError message={errors.current_balance} className="mt-2" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="interest_rate" value={t('Tasa de Interés (%)')} />
                            <TextInput
                                id="interest_rate"
                                type="number"
                                step="0.01"
                                name="interest_rate"
                                value={data.interest_rate}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('interest_rate', e.target.value)}
                            />
                            <InputError message={errors.interest_rate} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="monthly_payment" value={t('Pago Mensual')} />
                            <TextInput
                                id="monthly_payment"
                                type="number"
                                step="0.01"
                                name="monthly_payment"
                                value={data.monthly_payment}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('monthly_payment', e.target.value)}
                            />
                            <InputError message={errors.monthly_payment} className="mt-2" />
                        </div>
                    </div>

                    <div>
                        <InputLabel value={t('Tipo de Pago')} />
                        <div className="mt-2 flex gap-6">
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="radio"
                                    name="payment_type"
                                    value="fija"
                                    checked={data.payment_type === 'fija'}
                                    onChange={(e) => setData('payment_type', e.target.value)}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                {t('Fija')}
                            </label>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="radio"
                                    name="payment_type"
                                    value="variable"
                                    checked={data.payment_type === 'variable'}
                                    onChange={(e) => setData('payment_type', e.target.value)}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                />
                                {t('Variable')}
                            </label>
                        </div>
                        <InputError message={errors.payment_type} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="start_date" value={t('Fecha de Inicio')} />
                        <TextInput
                            id="start_date"
                            type="date"
                            name="start_date"
                            value={data.start_date}
                            className="mt-1 block w-full"
                            onChange={(e) => setData('start_date', e.target.value)}
                        />
                        <InputError message={errors.start_date} className="mt-2" />
                    </div>

                    <div className="flex items-center justify-end gap-4">
                        <Link href={route('debts.index')}>
                            <SecondaryButton type="button">{t('Cancelar')}</SecondaryButton>
                        </Link>
                        <PrimaryButton disabled={processing}>
                            {isEdit ? t('Actualizar deuda') : t('Crear deuda')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
