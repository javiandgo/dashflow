<?php

namespace App\Services;

use App\Models\User;
use App\Models\Movement;
use App\Models\Debt;
use App\Models\SavingGoal;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;

class ReportService
{
    public function generateMonthlyPDF(User $user, Carbon $month): string
    {
        $startOfMonth = $month->copy()->startOfMonth();
        $endOfMonth = $month->copy()->endOfMonth();

        $movements = Movement::where('user_id', $user->id)
            ->whereBetween('movement_date', [$startOfMonth, $endOfMonth])
            ->orderBy('movement_date')
            ->get();

        $incomeTotal = $movements->where('type', 'income')->sum('amount');
        $expenseTotal = $movements->where('type', 'expense')->sum('amount');

        $byCategory = $movements->groupBy(fn ($m) => $m->category?->name ?? 'Sin categoría')
            ->map(fn ($items) => [
                'total' => (float) $items->sum('amount'),
                'type' => $items->first()->type,
            ]);

        $debts = Debt::where('user_id', $user->id)->get();
        $totalDebt = $debts->sum('current_balance');

        $savings = SavingGoal::where('user_id', $user->id)->get();

        $data = [
            'month' => $month->format('F Y'),
            'generated_at' => now()->format('d/m/Y H:i'),
            'user' => $user->name,
            'income_total' => (float) $incomeTotal,
            'expense_total' => (float) $expenseTotal,
            'balance' => (float) ($incomeTotal - $expenseTotal),
            'by_category' => $byCategory,
            'total_debt' => (float) $totalDebt,
            'savings' => $savings,
            'movements' => $movements,
        ];

        $pdf = Pdf::loadView('pdfs.monthly-report', $data);
        $filename = "reporte-{$month->format('Y-m')}-{$user->id}.pdf";
        $path = storage_path("app/reports/{$filename}");

        if (!is_dir(storage_path('app/reports'))) {
            mkdir(storage_path('app/reports'), 0755, true);
        }

        $pdf->save($path);

        return $path;
    }
}
