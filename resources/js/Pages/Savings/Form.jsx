import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputError from '@/Components/InputError';
import { PiggyBank } from 'lucide-react';
import useTranslation from '@/Hooks/useTranslation';

export default function SavingForm({ savingGoal }) {
    const { t } = useTranslation();
    const isEditing = !!savingGoal;

    const { data, setData, post, put, processing, errors } = useForm({
        name: savingGoal?.name ?? '',
        target_amount: savingGoal?.target_amount ?? '',
        current_amount: savingGoal?.current_amount ?? '0',
        target_date: savingGoal?.target_date ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('savings.update', savingGoal.id), { preserveScroll: true });
        } else {
            post(route('savings.store'), { preserveScroll: true });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {isEditing ? t('Editar Meta') : t('Nueva Meta de Ahorro')}
                </h2>
            }
        >
            <Head title={isEditing ? t('Editar Meta') : t('Nueva Meta')} />

            <form onSubmit={submit} className="mx-auto max-w-2xl space-y-6 rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('Nombre de la meta')}</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                    />
                    <InputError message={errors.name} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">{t('Monto objetivo')}</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={data.target_amount}
                            onChange={(e) => setData('target_amount', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        />
                        <InputError message={errors.target_amount} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">{t('Monto actual')}</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={data.current_amount}
                            onChange={(e) => setData('current_amount', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        />
                        <InputError message={errors.current_amount} />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('Fecha límite')}</label>
                    <input
                        type="date"
                        value={data.target_date}
                        onChange={(e) => setData('target_date', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                    />
                    <InputError message={errors.target_date} />
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Link href={route('savings.index')}>
                        <SecondaryButton type="button">{t('Cancelar')}</SecondaryButton>
                    </Link>
                    <PrimaryButton disabled={processing}>
                        {isEditing ? t('Actualizar') : t('Crear meta')}
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
