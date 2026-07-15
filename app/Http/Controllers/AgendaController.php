<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAgendaTaskRequest;
use App\Models\AgendaTask;
use App\Models\WeeklyAgenda;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AgendaController extends Controller
{
    public function index(Request $request)
    {
        $weekStart = now()->startOfWeek();
        $weekEnd = now()->endOfWeek();

        $agenda = WeeklyAgenda::where('user_id', $request->user()->id)
            ->where('week_start', $weekStart->format('Y-m-d'))
            ->with('agendaTasks')
            ->first();

        if (!$agenda) {
            $agenda = WeeklyAgenda::create([
                'user_id' => $request->user()->id,
                'week_start' => $weekStart,
            ]);
        }

        return Inertia::render('Agenda/Index', [
            'agenda' => $agenda->agendaTasks->toArray(),
            'weekStart' => $weekStart->format('Y-m-d'),
            'weekEnd' => $weekEnd->format('Y-m-d'),
        ]);
    }

    public function store(StoreAgendaTaskRequest $request)
    {
        $validated = $request->validated();

        if (!isset($validated['agenda_id'])) {
            $weekStart = now()->startOfWeek();
            $agenda = WeeklyAgenda::firstOrCreate([
                'user_id' => $request->user()->id,
                'week_start' => $weekStart,
            ]);
            $validated['agenda_id'] = $agenda->id;
        }

        AgendaTask::create($validated);

        return redirect()->back()->with('success', 'Tarea agregada correctamente.');
    }

    public function toggleTask(Request $request, AgendaTask $task)
    {
        if ($task->agenda->user_id !== $request->user()->id) {
            abort(403);
        }

        $task->update([
            'is_completed' => !$task->is_completed,
        ]);

        return redirect()->back()->with('success', 'Tarea actualizada.');
    }

    public function deleteTask(Request $request, AgendaTask $task)
    {
        if ($task->agenda->user_id !== $request->user()->id) {
            abort(403);
        }

        $task->delete();

        return redirect()->back()->with('success', 'Tarea eliminada correctamente.');
    }
}
