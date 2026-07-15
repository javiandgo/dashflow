<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreIncomeSourceRequest;
use App\Models\IncomeSource;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IncomeSourceController extends Controller
{
    public function index(Request $request)
    {
        $incomeSources = IncomeSource::where('user_id', $request->user()->id)
            ->with('budgetAssignments.category')
            ->orderBy('name')
            ->get();

        return Inertia::render('IncomeSources/Index', [
            'incomeSources' => $incomeSources,
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('IncomeSources/Form');
    }

    public function edit(Request $request, IncomeSource $incomeSource)
    {
        if ($incomeSource->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('IncomeSources/Form', [
            'incomeSource' => $incomeSource,
        ]);
    }

    public function store(StoreIncomeSourceRequest $request)
    {
        IncomeSource::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        return redirect()->route('income-sources.index')->with('success', 'Fuente de ingreso creada correctamente.');
    }

    public function update(StoreIncomeSourceRequest $request, IncomeSource $incomeSource)
    {
        if ($incomeSource->user_id !== $request->user()->id) {
            abort(403);
        }

        $incomeSource->update($request->validated());

        return redirect()->route('income-sources.index')->with('success', 'Fuente de ingreso actualizada correctamente.');
    }

    public function destroy(Request $request, IncomeSource $incomeSource)
    {
        if ($incomeSource->user_id !== $request->user()->id) {
            abort(403);
        }

        $incomeSource->delete();

        return redirect()->back()->with('success', 'Fuente de ingreso eliminada correctamente.');
    }
}
