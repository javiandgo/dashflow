<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMovementRequest;
use App\Models\Category;
use App\Models\Movement;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MovementController extends Controller
{
    public function create(Request $request)
    {
        $categories = Category::where('user_id', $request->user()->id)->get();
        $incomeSources = \App\Models\IncomeSource::where('user_id', $request->user()->id)->get();
        $paymentMethods = \App\Models\PaymentMethod::where('user_id', $request->user()->id)->get();

        return Inertia::render('Movements/Form', [
            'categories' => $categories,
            'incomeSources' => $incomeSources,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function edit(Request $request, Movement $movement)
    {
        if ($movement->user_id !== $request->user()->id) {
            abort(403);
        }

        $categories = Category::where('user_id', $request->user()->id)->get();
        $incomeSources = \App\Models\IncomeSource::where('user_id', $request->user()->id)->get();
        $paymentMethods = \App\Models\PaymentMethod::where('user_id', $request->user()->id)->get();

        return Inertia::render('Movements/Form', [
            'movement' => $movement,
            'categories' => $categories,
            'incomeSources' => $incomeSources,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function index(Request $request)
    {
        $query = Movement::where('user_id', $request->user()->id)
            ->with(['category', 'incomeSource', 'paymentMethod']);

        if ($request->filled('month')) {
            $query->whereMonth('movement_date', $request->month);
        }

        if ($request->filled('year')) {
            $query->whereYear('movement_date', $request->year);
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        $movements = $query->orderBy('movement_date', 'desc')
            ->paginate(15)
            ->withQueryString();

        $categories = Category::where('user_id', $request->user()->id)->get();

        return Inertia::render('Movements/Index', [
            'movements' => $movements,
            'categories' => $categories,
            'filters' => $request->only(['month', 'year', 'type', 'category_id']),
        ]);
    }

    public function store(StoreMovementRequest $request)
    {
        Movement::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        return redirect()->back()->with('success', 'Movimiento registrado correctamente.');
    }

    public function update(StoreMovementRequest $request, Movement $movement)
    {
        if ($movement->user_id !== $request->user()->id) {
            abort(403);
        }

        $movement->update($request->validated());

        return redirect()->back()->with('success', 'Movimiento actualizado correctamente.');
    }

    public function destroy(Request $request, Movement $movement)
    {
        if ($movement->user_id !== $request->user()->id) {
            abort(403);
        }

        $movement->delete();

        return redirect()->back()->with('success', 'Movimiento eliminado correctamente.');
    }
}
