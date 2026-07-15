<?php

namespace App\Services;

use Illuminate\Support\Collection;

class DebtStrategyService
{
    public function calculateSnowball(Collection $debts): array
    {
        $sorted = $debts->sortBy('current_balance')->values();
        return $this->buildProjection($sorted);
    }

    public function calculateAvalanche(Collection $debts): array
    {
        $sorted = $debts->sortByDesc('interest_rate')->values();
        return $this->buildProjection($sorted);
    }

    private function buildProjection(Collection $debts): array
    {
        $projection = [];
        $remainingDebts = $debts->map(function ($debt) {
            return [
                'id' => $debt->id,
                'creditor' => $debt->creditor,
                'balance' => (float) $debt->current_balance,
                'interest_rate' => (float) $debt->interest_rate,
                'monthly_payment' => (float) $debt->monthly_payment,
            ];
        });

        $month = 1;
        $totalPaid = 0;
        $activeDebtIndex = 0;

        while ($remainingDebts->sum('balance') > 0.01 && $month <= 360) {
            $monthlyTotal = 0;
            $debtsThisMonth = [];

            foreach ($remainingDebts as $i => &$debt) {
                if ($debt['balance'] <= 0.01) {
                    continue;
                }

                $interest = $debt['balance'] * ($debt['interest_rate'] / 100 / 12);
                $payment = $debt['monthly_payment'];

                if ($i === $activeDebtIndex) {
                    $payment += 50;
                }

                $principalPayment = min($payment - $interest, $debt['balance']);
                $debt['balance'] = max(0, $debt['balance'] - $principalPayment);

                $debtsThisMonth[] = [
                    'creditor' => $debt['creditor'],
                    'payment' => round($payment, 2),
                    'interest' => round($interest, 2),
                    'remaining' => round($debt['balance'], 2),
                ];

                $monthlyTotal += $payment;
            }
            unset($debt);

            $totalPaid += $monthlyTotal;

            $projection[] = [
                'month' => $month,
                'debts' => $debtsThisMonth,
                'total_paid' => round($totalPaid, 2),
            ];

            if ($remainingDebts->firstWhere('balance', '>', 0.01) === null) {
                break;
            }

            if ($activeDebtIndex < $remainingDebts->count() && $remainingDebts[$activeDebtIndex]['balance'] <= 0.01) {
                $activeDebtIndex++;
            }

            $month++;
        }

        return $projection;
    }
}
