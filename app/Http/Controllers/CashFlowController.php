<?php

namespace App\Http\Controllers;

use App\Models\CashFlowProjection;
use App\Services\CashFlowProjectionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CashFlowController extends Controller
{
    public function index(Request $request, CashFlowProjectionService $cashFlowService)
    {
        $user = $request->user();

        $projections = CashFlowProjection::where('user_id', $user->id)
            ->where('is_actual', false)
            ->orderBy('month')
            ->get();

        $actuals = CashFlowProjection::where('user_id', $user->id)
            ->where('is_actual', true)
            ->orderBy('month')
            ->get();

        if ($projections->isEmpty()) {
            $projections = $cashFlowService->calculate($user, []);
        }

        return Inertia::render('CashFlow/Index', [
            'projections' => $projections,
            'actuals' => $actuals,
        ]);
    }

    public function saveAssumptions(Request $request, CashFlowProjectionService $cashFlowService)
    {
        $user = $request->user();

        $validated = $request->validate([
            'assumptions' => ['required', 'array'],
            'assumptions.*.income_adjustment' => ['numeric', 'min:0'],
            'assumptions.*.expense_adjustment' => ['numeric', 'min:0'],
            'assumptions.*.extraordinary' => ['numeric', 'min:0'],
        ]);

        $projections = $cashFlowService->calculate($user, $validated['assumptions']);

        CashFlowProjection::where('user_id', $user->id)->where('is_actual', false)->delete();

        foreach ($projections as $data) {
            CashFlowProjection::create(array_merge($data, [
                'user_id' => $user->id,
                'is_actual' => false,
            ]));
        }

        return redirect()->back()->with('success', 'Supuestos guardados correctamente.');
    }
}
