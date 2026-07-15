import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Checkbox from '@/Components/Checkbox';
import useTranslation from '@/Hooks/useTranslation';

export default function CrmForm({ contact }) {
    const { t } = useTranslation();
    const isEditing = !!contact;
    const { data, setData, post, put, processing, errors } = useForm({
        name: contact?.name || '',
        type: contact?.type || 'prospecto',
        status: contact?.status || 'prospecto',
        is_recurring: contact?.is_recurring || false,
        license_value: contact?.license_value || '',
        monthly_support: contact?.monthly_support || '',
        next_follow_up: contact?.next_follow_up || '',
        next_action: contact?.next_action || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('crm.update', contact.id));
        } else {
            post(route('crm.store'));
        }
    };

    const typeOptions = [
        { value: 'prospecto', label: t('Prospecto') },
        { value: 'cliente', label: t('Cliente') },
    ];

    const prospectStatuses = [
        { value: 'prospecto', label: t('Prospecto') },
        { value: 'cotizando', label: t('Cotizando') },
        { value: 'negociacion', label: t('Negociación') },
        { value: 'cerrado', label: t('Cerrado') },
        { value: 'perdido', label: t('Perdido') },
    ];

    const clientStatuses = [
        { value: 'activo', label: t('Activo') },
        { value: 'inactivo', label: t('Inactivo') },
    ];

    const statuses = data.type === 'prospecto' ? prospectStatuses : clientStatuses;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{isEditing ? t('Editar Contacto') : t('Nuevo Contacto')}</h2>}
        >
            <Head title={isEditing ? t('Editar Contacto') : t('Nuevo Contacto')} />

            <div className="mx-auto max-w-2xl">
                <form onSubmit={submit} className="space-y-6 rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                    {/* Name */}
                    <div>
                        <InputLabel htmlFor="name" value={t('Nombre')} />
                        <TextInput id="name" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 block w-full" required />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    {/* Type */}
                    <div>
                        <InputLabel value={t('Tipo')} />
                        <div className="mt-2 flex gap-4">
                            {typeOptions.map((opt) => (
                                <label key={opt.value} className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="type"
                                        value={opt.value}
                                        checked={data.type === opt.value}
                                        onChange={(e) => {
                                            setData('type', e.target.value);
                                            setData('status', e.target.value === 'prospecto' ? 'prospecto' : 'activo');
                                        }}
                                        className="text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-sm text-gray-700">{opt.label}</span>
                                </label>
                            ))}
                        </div>
                        <InputError message={errors.type} className="mt-2" />
                    </div>

                    {/* Status */}
                    <div>
                        <InputLabel htmlFor="status" value={t('Estado')} />
                        <select
                            id="status"
                            name="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        >
                            {statuses.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <InputError message={errors.status} className="mt-2" />
                    </div>

                    {/* Is Recurring */}
                    <div>
                        <label className="flex items-center gap-2">
                            <Checkbox
                                name="is_recurring"
                                checked={data.is_recurring}
                                onChange={(e) => setData('is_recurring', e.target.checked)}
                            />
                            <span className="text-sm text-gray-700">{t('Cliente recurrente')}</span>
                        </label>
                    </div>

                    {/* License Value */}
                    <div>
                        <InputLabel htmlFor="license_value" value={t('Valor Licencia')} />
                        <TextInput id="license_value" name="license_value" type="number" value={data.license_value} onChange={(e) => setData('license_value', e.target.value)} className="mt-1 block w-full" />
                        <InputError message={errors.license_value} className="mt-2" />
                    </div>

                    {/* Monthly Support */}
                    <div>
                        <InputLabel htmlFor="monthly_support" value={t('Soporte Mensual')} />
                        <TextInput id="monthly_support" name="monthly_support" type="number" value={data.monthly_support} onChange={(e) => setData('monthly_support', e.target.value)} className="mt-1 block w-full" />
                        <InputError message={errors.monthly_support} className="mt-2" />
                    </div>

                    {/* Next Follow-up */}
                    <div>
                        <InputLabel htmlFor="next_follow_up" value={t('Próximo Seguimiento')} />
                        <TextInput id="next_follow_up" name="next_follow_up" type="date" value={data.next_follow_up} onChange={(e) => setData('next_follow_up', e.target.value)} className="mt-1 block w-full" />
                        <InputError message={errors.next_follow_up} className="mt-2" />
                    </div>

                    {/* Next Action */}
                    <div>
                        <InputLabel htmlFor="next_action" value={t('Próxima Acción')} />
                        <textarea
                            id="next_action"
                            name="next_action"
                            value={data.next_action}
                            onChange={(e) => setData('next_action', e.target.value)}
                            rows={3}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                        />
                        <InputError message={errors.next_action} className="mt-2" />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Link href={route('crm.index')}>
                            <SecondaryButton type="button">{t('Cancelar')}</SecondaryButton>
                        </Link>
                        <PrimaryButton disabled={processing}>
                            {isEditing ? t('Actualizar') : t('Crear Contacto')}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
