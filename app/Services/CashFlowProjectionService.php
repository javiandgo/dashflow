<?php

namespace App\Services;

use App\Models\User;
use App\Models\CashFlowProjection;
use App\Models\Movement;
use App\Models\Debt;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class CashFlowProjectionService
{
    public function calculate(User $user, array $assumptions): Collection
    {
        $projections = collect();
        $startMonth = now()->startOfMonth();

        $currentBalance = (float) Movement::where('user_id', $user->id)
            ->select(DB::raw("SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END) as balance"))
            ->first()
            ?->balance ?? 0;

        for ($i = 0; $i < 12; $i++) {
            $month = $startMonth->copy()->addMonths($i);
            $monthKey = $month->format('Y-m');

            $avgIncome = Movement::where('user_id', $user->id)
                ->where('type', 'income')
                ->whereYear('movement_date', now()->year)
                ->avg('amount') ?? 0;

            $avgExpenses = Movement::where('user_id', $user->id)
                ->where('type', 'expense')
                ->whereYear('movement_date', now()->year)
                ->avg('amount') ?? 0;

            $incomeMultiplier = $assumptions[$monthKey]['income_adjustment'] ?? 1;
            $expenseMultiplier = $assumptions[$monthKey]['expense_adjustment'] ?? 1;

            $totalIncome = $avgIncome * $incomeMultiplier;
            $totalExpenses = $avgExpenses * $expenseMultiplier;
            $debtPayments = Debt::where('user_id', $user->id)->sum('monthly_payment');
            $extraordinary = $assumptions[$monthKey]['extraordinary'] ?? 0;
            $finalBalance = $currentBalance + $totalIncome - $totalExpenses - $debtPayments - $extraordinary;

            $projections->push([
                'month' => $month->format('Y-m'),
                'initial_balance' => round($currentBalance, 2),
                'total_income' => round($totalIncome, 2),
                'total_expenses' => round($totalExpenses, 2),
                'debt_payments' => round($debtPayments, 2),
                'extraordinary' => round($extraordinary, 2),
                'final_balance' => round($finalBalance, 2),
            ]);

            $currentBalance = $finalBalance;
        }

        return $projections;
    }

    public function recalculate(User $user): void
    {
        $existing = CashFlowProjection::where('user_id', $user->id)->where('is_actual', false)->get();
        $assumptions = [];

        foreach ($existing as $projection) {
            $monthKey = $projection->month instanceof \Carbon\Carbon
                ? $projection->month->format('Y-m')
                : date('Y-m', strtotime($projection->month));

            $assumptions[$monthKey] = [
                'income_adjustment' => $projection->total_income > 0 ? 1 : 1,
                'expense_adjustment' => $projection->total_expenses > 0 ? 1 : 1,
                'extraordinary' => $projection->extraordinary_payments,
            ];
        }

        $projections = $this->calculate($user, $assumptions);

        CashFlowProjection::where('user_id', $user->id)->where('is_actual', false)->delete();

        foreach ($projections as $data) {
            CashFlowProjection::create(array_merge($data, [
                'user_id' => $user->id,
                'is_actual' => false,
            ]));
        }
    }
}
