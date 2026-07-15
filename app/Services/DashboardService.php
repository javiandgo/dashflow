<?php

namespace App\Services;

use App\Models\User;
use App\Models\Movement;
use App\Models\Debt;
use App\Models\CrmContact;
use App\Models\Objective;
use App\Models\SavingGoal;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function getKPIs(User $user): array
    {
        $now = now();
        $monthStart = $now->copy()->startOfMonth();
        $monthEnd = $now->copy()->endOfMonth();

        $incomeThisMonth = Movement::where('user_id', $user->id)
            ->where('type', 'income')
            ->whereBetween('movement_date', [$monthStart, $monthEnd])
            ->sum('amount');

        $expensesThisMonth = Movement::where('user_id', $user->id)
            ->where('type', 'expense')
            ->whereBetween('movement_date', [$monthStart, $monthEnd])
            ->sum('amount');

        $totalIncome = Movement::where('user_id', $user->id)
            ->where('type', 'income')
            ->sum('amount');

        $totalExpenses = Movement::where('user_id', $user->id)
            ->where('type', 'expense')
            ->sum('amount');

        $totalDebt = Debt::where('user_id', $user->id)->sum('current_balance');

        $totalSavings = SavingGoal::where('user_id', $user->id)->sum('current_amount');

        $netWorth = $totalIncome - $totalExpenses - $totalDebt + $totalSavings;

        $goals = Objective::where('user_id', $user->id)->where('is_active', true)->get();
        $goalProgress = $goals->map(function ($goal) {
            return [
                'name' => $goal->name,
                'target' => (float) $goal->target_value,
                'current' => (float) $goal->current_value,
                'progress' => $goal->target_value > 0 ? min(100, round(($goal->current_value / $goal->target_value) * 100, 1)) : 0,
            ];
        });

        $activeClients = CrmContact::where('user_id', $user->id)
            ->where('type', 'client')
            ->count();

        $mrr = CrmContact::where('user_id', $user->id)
            ->where('is_recurring', true)
            ->sum('monthly_support');

        return [
            'income_this_month' => (float) $incomeThisMonth,
            'expenses_this_month' => (float) $expensesThisMonth,
            'cash_flow' => (float) ($incomeThisMonth - $expensesThisMonth),
            'total_debt' => (float) $totalDebt,
            'net_worth' => (float) $netWorth,
            'goal_progress' => $goalProgress,
            'active_clients' => $activeClients,
            'mrr' => (float) $mrr,
        ];
    }

    public function getChartData(User $user): array
    {
        $months = collect();
        for ($i = 11; $i >= 0; $i--) {
            $months->push(now()->subMonths($i)->format('Y-m'));
        }

        $data = Movement::where('user_id', $user->id)
            ->where('movement_date', '>=', now()->subMonths(12)->startOfMonth())
            ->select(
                DB::raw("DATE_FORMAT(movement_date, '%Y-%m') as month"),
                'type',
                DB::raw('SUM(amount) as total')
            )
            ->groupBy('month', 'type')
            ->get()
            ->groupBy('month');

        $chartData = [];
        foreach ($months as $month) {
            $monthData = $data->get($month, collect());
            $chartData[] = [
                'month' => $month,
                'income' => (float) $monthData->where('type', 'income')->first()?->total ?? 0,
                'expenses' => (float) $monthData->where('type', 'expense')->first()?->total ?? 0,
            ];
        }

        return $chartData;
    }
}
