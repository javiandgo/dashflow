<?php

namespace App\Http\Controllers;

use App\Services\ReportService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function monthly(Request $request)
    {
        $month = $request->input('month', now()->format('Y-m'));

        return Inertia::render('Reports/Monthly', [
            'month' => $month,
        ]);
    }

    public function downloadPDF(Request $request, ReportService $reportService)
    {
        $month = $request->input('month', now()->format('Y-m'));
        $carbonMonth = \Carbon\Carbon::parse($month);

        $path = $reportService->generateMonthlyPDF($request->user(), $carbonMonth);

        return response()->download($path)->deleteFileAfterSend(true);
    }
}
