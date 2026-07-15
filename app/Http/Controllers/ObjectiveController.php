<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreObjectiveRequest;
use App\Models\Objective;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ObjectiveController extends Controller
{
    public function create()
    {
        return Inertia::render('Objectives/Form');
    }

    public function edit(Request $request, Objective $objective)
    {
        if ($objective->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('Objectives/Form', [
            'objective' => $objective,
        ]);
    }

    public function index(Request $request)
    {
        $objectives = Objective::where('user_id', $request->user()->id)
            ->orderBy('end_date')
            ->get();

        return Inertia::render('Objectives/Index', [
            'objectives' => $objectives,
        ]);
    }

    public function store(StoreObjectiveRequest $request)
    {
        Objective::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
            'current_value' => 0,
            'is_active' => true,
        ]);

        return redirect()->back()->with('success', 'Objetivo creado correctamente.');
    }

    public function update(StoreObjectiveRequest $request, Objective $objective)
    {
        if ($objective->user_id !== $request->user()->id) {
            abort(403);
        }

        $objective->update($request->validated());

        return redirect()->back()->with('success', 'Objetivo actualizado correctamente.');
    }

    public function destroy(Request $request, Objective $objective)
    {
        if ($objective->user_id !== $request->user()->id) {
            abort(403);
        }

        $objective->delete();

        return redirect()->back()->with('success', 'Objetivo eliminado correctamente.');
    }
}
