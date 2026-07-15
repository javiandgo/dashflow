<?php

namespace App\Http\Controllers;

use App\Models\Investment;
use App\Models\InvestmentUpdate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InvestmentController extends Controller
{
    public function create()
    {
        return Inertia::render('Investments/Form');
    }

    public function edit(Request $request, Investment $investment)
    {
        if ($investment->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('Investments/Form', [
            'investment' => $investment,
        ]);
    }

    public function index(Request $request)
    {
        $investments = Investment::where('user_id', $request->user()->id)
            ->with('investmentUpdates')
            ->orderBy('name')
            ->get();

        return Inertia::render('Investments/Index', [
            'investments' => $investments,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string'],
            'initial_amount' => ['required', 'numeric', 'min:0'],
            'current_amount' => ['required', 'numeric', 'min:0'],
            'estimated_return' => ['nullable', 'numeric', 'min:0'],
        ]);

        Investment::create([
            'user_id' => $request->user()->id,
            ...$validated,
        ]);

        return redirect()->back()->with('success', 'Inversión registrada correctamente.');
    }

    public function update(Request $request, Investment $investment)
    {
        if ($investment->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string'],
            'initial_amount' => ['required', 'numeric', 'min:0'],
            'current_amount' => ['required', 'numeric', 'min:0'],
            'estimated_return' => ['nullable', 'numeric', 'min:0'],
        ]);

        $investment->update($validated);

        return redirect()->back()->with('success', 'Inversión actualizada correctamente.');
    }

    public function addUpdate(Request $request, Investment $investment)
    {
        if ($investment->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'new_amount' => ['required', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string'],
        ]);

        $returnPercentage = $investment->current_amount > 0
            ? (($validated['new_amount'] - $investment->current_amount) / $investment->current_amount) * 100
            : 0;

        $investment->investmentUpdates()->create([
            'previous_amount' => $investment->current_amount,
            'new_amount' => $validated['new_amount'],
            'return_percentage' => $returnPercentage,
            'update_date' => now(),
            'notes' => $validated['notes'] ?? null,
        ]);

        $investment->update([
            'current_amount' => $validated['new_amount'],
        ]);

        return redirect()->back()->with('success', 'Actualización registrada correctamente.');
    }
}
