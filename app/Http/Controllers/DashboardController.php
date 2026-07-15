<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request, DashboardService $dashboardService)
    {
        $user = $request->user();

        return Inertia::render('Dashboard', [
            'kpis' => $dashboardService->getKPIs($user),
            'chartData' => $dashboardService->getChartData($user),
        ]);
    }
}
