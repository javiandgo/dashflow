import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useState, useEffect, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, subMonths, addMonths, isSameDay, parseISO, getDay } from 'date-fns';
import { es } from 'date-fns/locale';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import useTranslation from '@/Hooks/useTranslation';
import { Plus, Trash2, BarChart3, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PersonalIndicators({ indicators, month }) {
    const { t } = useTranslation();

    const INDICATOR_TYPES = [
        { value: 'numeric', label: t('Numérico') },
        { value: 'boolean', label: t('Sí/No') },
        { value: 'rating', label: t('Valoración 1-5') },
        { value: 'custom', label: t('Texto libre') },
    ];

    const { flash } = usePage().props;
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState(format(today, 'yyyy-MM-dd'));
    const [currentMonth, setCurrentMonth] = useState(month || format(today, 'yyyy-MM'));
    const [entries, setEntries] = useState({});
    const [showForm, setShowForm] = useState(false);
    const [newName, setNewName] = useState('');
    const [newType, setNewType] = useState('numeric');
    const [newError, setNewError] = useState('');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const monthLabel = format(new Date(currentMonth + '-01'), 'MMMM yyyy', { locale: es });
    const monthStart = startOfMonth(new Date(currentMonth + '-01'));
    const monthEnd = endOfMonth(monthStart);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const startDay = getDay(monthStart);

    useEffect(() => {
        const initial = {};
        (indicators || []).forEach((ind) => {
            const entry = (ind.indicator_entries || []).find((e) => e.entry_date === selectedDate);
            initial[ind.id] = entry?.value ?? '';
        });
        setEntries(initial);
    }, [indicators, selectedDate]);

    useEffect(() => {
        if (flash?.success) {
            setSaved(true);
            const t = setTimeout(() => setSaved(false), 3000);
            return () => clearTimeout(t);
        }
    }, [flash]);

    const handleEntryChange = (id, value) => {
        setEntries((prev) => ({ ...prev, [id]: value }));
    };

    const saveEntries = () => {
        setSaving(true);
        router.post(route('indicators.entries.store'), {
            ...entries,
            date: selectedDate,
        }, {
            preserveScroll: true,
            onFinish: () => setSaving(false),
        });
    };

    const changeMonth = (dir) => {
        const d = dir === 1 ? addMonths(new Date(currentMonth + '-01'), 1) : subMonths(new Date(currentMonth + '-01'), 1);
        const newMonth = format(d, 'yyyy-MM');
        setCurrentMonth(newMonth);
        router.get(route('indicators.index'), { month: newMonth }, { preserveScroll: true, preserveState: false });
    };

    const addIndicator = () => {
        const name = newName.trim();
        if (!name) { setNewError(t('El nombre es requerido')); return; }
        setNewError('');
        router.post(route('indicators.store'), { name, type: newType }, {
            preserveScroll: true,
            onSuccess: () => { setNewName(''); setNewType('numeric'); setShowForm(false); },
        });
    };

    const deleteIndicator = (id) => {
        if (!confirm(t('¿Eliminar este indicador y todos sus registros?'))) return;
        router.delete(route('indicators.destroy', id), { preserveScroll: true });
    };

    const getEntryForDay = (indicatorId, day) => {
        const ind = indicators?.find((i) => i.id === indicatorId);
        if (!ind) return null;
        const dayStr = format(day, 'yyyy-MM-dd');
        return (ind.indicator_entries || []).find((e) => e.entry_date === dayStr);
    };

    const renderInput = (indicator) => {
        const val = entries[indicator.id] ?? '';

        if (indicator.type === 'boolean') {
            return (
                <input
                    type="checkbox"
                    checked={val === 'true' || val === true || val === '1'}
                    onChange={(e) => handleEntryChange(indicator.id, e.target.checked ? 'true' : 'false')}
                    className="mt-1 rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                />
            );
        }
        if (indicator.type === 'rating') {
            return (
                <div className="mt-1 flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} type="button" onClick={() => handleEntryChange(indicator.id, String(n))}
                            className={`size-8 rounded-full text-sm font-medium transition ${Number(val) >= n ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>{n}
                        </button>
                    ))}
                </div>
            );
        }
        if (indicator.type === 'custom') {
            return <input type="text" value={val} onChange={(e) => handleEntryChange(indicator.id, e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5" />;
        }
        return <input type="number" step="any" value={val} onChange={(e) => handleEntryChange(indicator.id, e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5" />;
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Indicadores Personales')}</h2>}
        >
            <Head title={t('Indicadores Personales')} />

            {saved && (
                <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700 flex items-center gap-2">
                    <span>✓</span> {t('Registros guardados correctamente')}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                {/* Left: Daily entry form */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-xs">
                        <div className="mb-4">
                            <h3 className="text-base font-semibold text-gray-900">{t('Registro Diario')}</h3>
                            <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                                className="mt-2 block w-full rounded-md border-gray-300 shadow-sm text-base focus:border-indigo-500 focus:ring-indigo-500" />
                        </div>

                        {(!indicators || indicators.length === 0) ? (
                            <div className="py-6 text-center">
                                <BarChart3 className="mx-auto mb-2 size-8 text-gray-300" />
                                <p className="text-sm text-gray-500">{t('No hay indicadores configurados.')}</p>
                                <button onClick={() => setShowForm(true)}
                                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                                    <Plus className="size-4" /> {t('Agregar indicador')}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                                {indicators.map((ind) => (
                                    <div key={ind.id} className="group rounded-lg border border-gray-200 p-3 hover:border-gray-300 transition">
                                        <div className="flex items-start justify-between mb-1">
                                            <span className="text-sm font-medium text-gray-700">{ind.name}</span>
                                            <button onClick={() => deleteIndicator(ind.id)}
                                                className="opacity-0 group-hover:opacity-100 rounded p-0.5 text-gray-400 hover:text-red-600 transition">
                                                <Trash2 className="size-3.5" />
                                            </button>
                                        </div>
                                        {renderInput(ind)}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-4 flex items-center justify-between">
                            <button onClick={() => setShowForm(true)}
                                className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
                                <Plus className="size-4" /> {t('Agregar')}
                            </button>
                            {indicators?.length > 0 && (
                                <PrimaryButton onClick={saveEntries} disabled={saving}>
                                    {saving ? t('Guardando...') : saved ? t('Guardado ✓') : t('Guardar')}
                                </PrimaryButton>
                            )}
                        </div>
                    </div>

                    {/* Add indicator inline form */}
                    {showForm && (
                        <div className="rounded-xl bg-indigo-50 p-4 ring-1 ring-indigo-200 shadow-xs">
                            <div className="mb-3 flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-gray-900">{t('Nuevo Indicador')}</h4>
                                <button onClick={() => { setShowForm(false); setNewError(''); }}
                                    className="rounded p-1 text-gray-400 hover:text-gray-600"><X className="size-4" /></button>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">{t('Nombre')}</label>
                                    <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
                                        placeholder={t('Ej: Horas de sueño')}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500" autoFocus />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">{t('Tipo')}</label>
                                    <select value={newType} onChange={(e) => setNewType(e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500">
                                        {INDICATOR_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                                    </select>
                                </div>
                                {newError && <p className="text-sm text-red-600">{newError}</p>}
                                <div className="flex justify-end gap-2">
                                    <SecondaryButton onClick={() => { setShowForm(false); setNewError(''); }}>{t('Cancelar')}</SecondaryButton>
                                    <PrimaryButton onClick={addIndicator}>{t('Crear')}</PrimaryButton>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: Monthly calendar view */}
                <div className="lg:col-span-3">
                    <div className="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-xs">
                        {/* Month navigation */}
                        <div className="flex items-center justify-between mb-4">
                            <button onClick={() => changeMonth(-1)}
                                className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                                <ChevronLeft className="size-5" />
                            </button>
                            <h3 className="text-base font-semibold text-gray-900 capitalize">{monthLabel}</h3>
                            <button onClick={() => changeMonth(1)}
                                className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                                <ChevronRight className="size-5" />
                            </button>
                        </div>

                        {(!indicators || indicators.length === 0) ? (
                            <p className="text-sm text-gray-400 py-8 text-center">{t('Sin datos')}</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs border-collapse">
                                    <thead>
                                        <tr>
                                            <th className="sticky left-0 z-10 bg-white py-1.5 pr-2 text-left font-medium text-gray-500 min-w-[80px]">{t('Indicador')}</th>
                                            {Array.from({ length: startDay }, (_, i) => (
                                                <th key={`empty-${i}`} className="py-1.5 px-0.5 w-7" />
                                            ))}
                                            {daysInMonth.map((day) => (
                                                <th key={day.toISOString()} className={`py-1.5 px-0.5 text-center font-medium w-7 ${isSameDay(day, today) ? 'text-indigo-600' : 'text-gray-500'}`}>
                                                    {format(day, 'd')}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {indicators.map((ind) => (
                                            <tr key={ind.id} className="border-b border-gray-50">
                                                <td className="sticky left-0 z-10 bg-white py-1 pr-2 text-xs font-medium text-gray-700 whitespace-nowrap">{ind.name}</td>
                                                {Array.from({ length: startDay }, (_, i) => (
                                                    <td key={`empty-${i}`} className="py-1 px-0.5" />
                                                ))}
                                                {daysInMonth.map((day) => {
                                                    const entry = getEntryForDay(ind.id, day);
                                                    const isToday = isSameDay(day, today);
                                                    const cellClass = isToday ? 'bg-indigo-50' : '';
                                                    let display = entry?.value ?? '';
                                                    if (ind.type === 'boolean') display = entry?.value === 'true' ? '✓' : (entry ? '—' : '');
                                                    if (ind.type === 'rating' && entry) display = entry.value;
                                                    return (
                                                        <td key={day.toISOString()}
                                                            className={`py-1 px-0.5 text-center ${cellClass} ${entry ? 'text-gray-800 font-medium' : 'text-gray-300'}`}
                                                            title={entry ? `${ind.name}: ${display} (${format(day, 'd/M')})` : ''}>
                                                            {display}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
