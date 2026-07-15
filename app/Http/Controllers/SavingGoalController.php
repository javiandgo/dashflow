<?php

namespace App\Http\Controllers;

use App\Models\SavingGoal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SavingGoalController extends Controller
{
    public function create()
    {
        return Inertia::render('Savings/Form');
    }

    public function edit(Request $request, SavingGoal $savingGoal)
    {
        if ($savingGoal->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('Savings/Form', [
            'savingGoal' => $savingGoal,
        ]);
    }

    public function index(Request $request)
    {
        $savings = SavingGoal::where('user_id', $request->user()->id)
            ->orderBy('target_date')
            ->get();

        return Inertia::render('Savings/Index', [
            'savings' => $savings,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'target_amount' => ['required', 'numeric', 'min:0'],
            'current_amount' => ['required', 'numeric', 'min:0'],
            'target_date' => ['required', 'date'],
        ]);

        SavingGoal::create([
            'user_id' => $request->user()->id,
            ...$validated,
        ]);

        return redirect()->back()->with('success', 'Meta de ahorro creada correctamente.');
    }

    public function update(Request $request, SavingGoal $savingGoal)
    {
        if ($savingGoal->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'target_amount' => ['required', 'numeric', 'min:0'],
            'current_amount' => ['required', 'numeric', 'min:0'],
            'target_date' => ['required', 'date'],
        ]);

        $savingGoal->update($validated);

        return redirect()->back()->with('success', 'Meta de ahorro actualizada correctamente.');
    }

    public function destroy(Request $request, SavingGoal $savingGoal)
    {
        if ($savingGoal->user_id !== $request->user()->id) {
            abort(403);
        }

        $savingGoal->delete();

        return redirect()->back()->with('success', 'Meta de ahorro eliminada correctamente.');
    }
}
