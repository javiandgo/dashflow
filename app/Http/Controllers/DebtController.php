<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDebtRequest;
use App\Http\Requests\StoreDebtPaymentRequest;
use App\Models\Debt;
use App\Models\DebtPayment;
use App\Services\DebtStrategyService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DebtController extends Controller
{
    public function create()
    {
        return Inertia::render('Debts/Form');
    }

    public function edit(Request $request, Debt $debt)
    {
        if ($debt->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('Debts/Form', [
            'debt' => $debt,
        ]);
    }

    public function index(Request $request)
    {
        $debts = Debt::where('user_id', $request->user()->id)
            ->with('debtPayments')
            ->orderBy('creditor')
            ->get();

        return Inertia::render('Debts/Index', [
            'debts' => $debts,
        ]);
    }

    public function store(StoreDebtRequest $request)
    {
        Debt::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        return redirect()->back()->with('success', 'Deuda registrada correctamente.');
    }

    public function show(Request $request, Debt $debt)
    {
        if ($debt->user_id !== $request->user()->id) {
            abort(403);
        }

        $debt->load('debtPayments');

        return Inertia::render('Debts/Show', [
            'debt' => $debt,
        ]);
    }

    public function update(StoreDebtRequest $request, Debt $debt)
    {
        if ($debt->user_id !== $request->user()->id) {
            abort(403);
        }

        $debt->update($request->validated());

        return redirect()->back()->with('success', 'Deuda actualizada correctamente.');
    }

    public function destroy(Request $request, Debt $debt)
    {
        if ($debt->user_id !== $request->user()->id) {
            abort(403);
        }

        $debt->delete();

        return redirect()->back()->with('success', 'Deuda eliminada correctamente.');
    }

    public function registerPayment(StoreDebtPaymentRequest $request, Debt $debt)
    {
        if ($debt->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validated();
        $validated['difference'] = $validated['expected_amount'] - $validated['real_amount'];
        $validated['new_balance'] = $debt->current_balance - $validated['real_amount'];

        $debt->debtPayments()->create($validated);

        $debt->update([
            'current_balance' => max(0, $debt->current_balance - $validated['real_amount']),
        ]);

        return redirect()->back()->with('success', 'Pago registrado correctamente.');
    }

    public function compareStrategies(Request $request, DebtStrategyService $strategyService)
    {
        $debts = Debt::where('user_id', $request->user()->id)->get();

        if ($debts->isEmpty()) {
            return redirect()->back()->with('error', 'No hay deudas registradas para comparar.');
        }

        return Inertia::render('Debts/Strategies', [
            'snowball' => $strategyService->calculateSnowball($debts),
            'avalanche' => $strategyService->calculateAvalanche($debts),
        ]);
    }
}
