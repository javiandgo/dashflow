import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import useTranslation from '@/Hooks/useTranslation';

export default function InvestmentForm({ investment }) {
    const { t } = useTranslation();
    const isEdit = !!investment;
    const { data, setData, post, put, processing, errors } = useForm({
        name: investment?.name ?? '',
        type: investment?.type ?? '',
        initial_amount: investment?.initial_amount ?? '',
        current_amount: investment?.current_amount ?? '',
        estimated_return: investment?.estimated_return ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route('investments.update', investment.id));
        } else {
            post(route('investments.store'));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {isEdit ? t('Editar inversión') : t('Nueva inversión')}
                </h2>
            }
        >
            <Head title={isEdit ? t('Editar inversión') : t('Nueva inversión')} />

            <div className="mx-auto max-w-2xl">
                <form onSubmit={submit} className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="name" value={t('Nombre')} />
                            <TextInput
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="type" value={t('Tipo')} />
                            <TextInput
                                id="type"
                                type="text"
                                name="type"
                                value={data.type}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('type', e.target.value)}
                                placeholder={t('Ej: CETES, Acciones, FIC')}
                            />
                            <InputError message={errors.type} className="mt-2" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="initial_amount" value={t('Monto Inicial')} />
                            <TextInput
                                id="initial_amount"
                                type="number"
                                step="0.01"
                                name="initial_amount"
                                value={data.initial_amount}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('initial_amount', e.target.value)}
                            />
                            <InputError message={errors.initial_amount} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="current_amount" value={t('Valor Actual')} />
                            <TextInput
                                id="current_amount"
                                type="number"
                                step="0.01"
                                name="current_amount"
                                value={data.current_amount}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('current_amount', e.target.value)}
                            />
                            <InputError message={errors.current_amount} className="mt-2" />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="estimated_return" value={t('Rendimiento Estimado (%)')} />
                        <TextInput
                            id="estimated_return"
                            type="number"
                            step="0.01"
                            name="estimated_return"
                            value={data.estimated_return}
                            className="mt-1 block w-full"
                            onChange={(e) => setData('estimated_return', e.target.value)}
                        />
                        <InputError message={errors.estimated_return} className="mt-2" />
                    </div>

                    <div className="flex items-center justify-end gap-4">
                        <Link href={route('investments.index')}>
                            <SecondaryButton type="button">{t('Cancelar')}</SecondaryButton>
                        </Link>
                        <PrimaryButton disabled={processing}>
                            {isEdit ? t('Actualizar inversión') : t('Crear inversión')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
