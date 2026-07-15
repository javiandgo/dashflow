import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import { format, addWeeks, subWeeks, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import useTranslation from '@/Hooks/useTranslation';
import {
    ChevronLeft,
    ChevronRight,
    Plus,
    CheckCircle2,
    Circle,
    Briefcase,
    Users,
    Dumbbell,
    Store,
    Sun,
} from 'lucide-react';

export default function WeekView({ agenda, weekStart }) {
    const { t } = useTranslation();

    const blockIcons = {
        Trabajo: Briefcase,
        Familia: Users,
        Gimnasio: Dumbbell,
        ZyntraPOS: Store,
        Descanso: Sun,
    };

    const blockColors = {
        Trabajo: 'bg-blue-50 border-blue-200 text-blue-700',
        Familia: 'bg-rose-50 border-rose-200 text-rose-700',
        Gimnasio: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        ZyntraPOS: 'bg-violet-50 border-violet-200 text-violet-700',
        Descanso: 'bg-amber-50 border-amber-200 text-amber-700',
    };

    const [currentStart, setCurrentStart] = useState(() => {
        if (weekStart) return parseISO(weekStart);
        return startOfWeek(new Date(), { weekStartsOn: 1 });
    });

    const weekDays = useMemo(() =>
        Array.from({ length: 7 }, (_, i) => addDays(currentStart, i)),
        [currentStart]
    );

    const [newTaskText, setNewTaskText] = useState({});
    const [activeDay, setActiveDay] = useState(null);

    const prevWeek = () => setCurrentStart((d) => subWeeks(d, 1));
    const nextWeek = () => setCurrentStart((d) => addWeeks(d, 1));
    const today = new Date();

    const weekLabel = useMemo(() => {
        const from = format(weekDays[0], 'd MMM', { locale: es });
        const to = format(weekDays[6], 'd MMM, yyyy', { locale: es });
        return `${from} - ${to}`;
    }, [weekDays]);

    const toggleTask = (task) => {
        router.put(route('agenda.tasks.toggle', task.id), {
            is_completed: !task.is_completed,
        });
    };

    const addTask = (dayIndex) => {
        const text = newTaskText[dayIndex]?.trim();
        if (!text) return;
        router.post(route('agenda.store'), {
            title: text,
            block_type: activeDay.toLowerCase(),
        });
        setNewTaskText((prev) => ({ ...prev, [dayIndex]: '' }));
        setActiveDay(null);
    };

    const tasksForDay = (day) =>
        agenda?.filter((t) => isSameDay(parseISO(t.date), day)) || [];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Agenda Semanal')}</h2>}
        >
            <Head title={t('Agenda Semanal')} />

            {/* Week navigation */}
            <div className="mb-6 flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-gray-200 shadow-xs">
                <button onClick={prevWeek} className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                    <ChevronLeft className="size-5" />
                </button>
                <span className="text-base font-semibold text-gray-900 capitalize">
                    {weekLabel}
                </span>
                <button onClick={nextWeek} className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                    <ChevronRight className="size-5" />
                </button>
            </div>

            {/* Week grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
                {weekDays.map((day, dayIndex) => {
                    const dayStr = format(day, 'yyyy-MM-dd');
                    const isToday = isSameDay(day, today);
                    const dayName = format(day, 'EEEE', { locale: es });
                    const dayNum = format(day, 'd');
                    const tasks = tasksForDay(day);

                    return (
                        <div
                            key={dayStr}
                            className={`rounded-xl bg-white ring-1 shadow-xs overflow-hidden ${isToday ? 'ring-indigo-400' : 'ring-gray-200'}`}
                        >
                            {/* Day header */}
                            <div className={`px-3 py-2 border-b ${isToday ? 'bg-indigo-50 border-indigo-200' : 'bg-gray-50 border-gray-200'}`}>
                                <p className="text-xs font-medium text-gray-500 capitalize">{dayName}</p>
                                <p className={`text-lg font-bold ${isToday ? 'text-indigo-600' : 'text-gray-900'}`}>{dayNum}</p>
                            </div>

                            {/* Blocks */}
                            <div className="p-2 space-y-2">
                                {Object.entries(blockIcons).map(([blockName, Icon]) => {
                                    const blockTasks = tasks.filter((t) => t.block === blockName);
                                    const isComplete = blockTasks.length > 0 && blockTasks.every((t) => t.is_completed);

                                    return (
                                        <div key={blockName} className={`rounded-lg border p-2 ${blockColors[blockName]}`}>
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <Icon className="size-3.5" />
                                                <span className="text-xs font-medium">{t(blockName)}</span>
                                                {blockTasks.length > 0 && (
                                                    <span className="ml-auto text-[10px] opacity-60">{blockTasks.filter(t=>t.is_completed).length}/{blockTasks.length}</span>
                                                )}
                                            </div>
                                            {blockTasks.map((task) => (
                                                <div key={task.id} className="flex items-start gap-1.5 py-0.5">
                                                    <button onClick={() => toggleTask(task)} className="mt-0.5 shrink-0">
                                                        {task.is_completed ? (
                                                            <CheckCircle2 className="size-3.5 text-emerald-500" />
                                                        ) : (
                                                            <Circle className="size-3.5 text-gray-400" />
                                                        )}
                                                    </button>
                                                    <span className={`text-xs ${task.is_completed ? 'line-through text-gray-400' : ''}`}>
                                                        {task.description}
                                                    </span>
                                                </div>
                                            ))}
                                            <button
                                                onClick={() => { setActiveDay(blockName); setNewTaskText((prev) => prev); }}
                                                className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium opacity-60 hover:opacity-100 transition"
                                            >
                                                <Plus className="size-3" />
                                                {t('Agregar tarea')}
                                            </button>

                                            {activeDay === blockName && (
                                                <form
                                                    onSubmit={(e) => {
                                                        e.preventDefault();
                                                        addTask(dayIndex);
                                                    }}
                                                    className="mt-1 flex gap-1"
                                                >
                                                    <input
                                                        type="text"
                                                        value={newTaskText[dayIndex] || ''}
                                                        onChange={(e) => setNewTaskText((prev) => ({ ...prev, [dayIndex]: e.target.value }))}
                                                        placeholder={t('Nueva tarea...')}
                                                        className="w-full rounded border border-gray-300 px-1.5 py-0.5 text-[11px] focus:border-indigo-500 focus:ring-indigo-500"
                                                        autoFocus
                                                    />
                                                    <button type="submit" className="rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white hover:bg-indigo-500">
                                                        {t('OK')}
                                                    </button>
                                                </form>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </AuthenticatedLayout>
    );
}
