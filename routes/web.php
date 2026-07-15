<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PaymentMethodController;
use App\Http\Controllers\MovementController;
use App\Http\Controllers\IncomeSourceController;
use App\Http\Controllers\DebtController;
use App\Http\Controllers\InvestmentController;
use App\Http\Controllers\SavingGoalController;
use App\Http\Controllers\ObjectiveController;
use App\Http\Controllers\CrmController;
use App\Http\Controllers\AgendaController;
use App\Http\Controllers\PersonalIndicatorController;
use App\Http\Controllers\CashFlowController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\LocaleController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/locale', [LocaleController::class, 'update'])->name('locale.update');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    Route::resource('categories', CategoryController::class);
    Route::resource('payment-methods', PaymentMethodController::class);
    Route::resource('movements', MovementController::class);
    Route::resource('income-sources', IncomeSourceController::class);

    Route::get('/debts/strategies', [DebtController::class, 'compareStrategies'])->name('debts.strategies');
    Route::resource('debts', DebtController::class);
    Route::post('/debts/{debt}/payments', [DebtController::class, 'registerPayment'])->name('debts.payments.store');

    Route::resource('investments', InvestmentController::class);
    Route::post('/investments/{investment}/updates', [InvestmentController::class, 'addUpdate'])->name('investments.updates.store');

    Route::resource('savings', SavingGoalController::class);

    Route::resource('objectives', ObjectiveController::class);

    Route::resource('crm', CrmController::class);

    Route::get('/agenda', [AgendaController::class, 'index'])->name('agenda.index');
    Route::post('/agenda', [AgendaController::class, 'store'])->name('agenda.store');
    Route::put('/agenda/tasks/{task}', [AgendaController::class, 'toggleTask'])->name('agenda.tasks.toggle');
    Route::delete('/agenda/tasks/{task}', [AgendaController::class, 'deleteTask'])->name('agenda.tasks.destroy');

    Route::get('/indicators', [PersonalIndicatorController::class, 'index'])->name('indicators.index');
    Route::post('/indicators', [PersonalIndicatorController::class, 'store'])->name('indicators.store');
    Route::post('/indicators/entries', [PersonalIndicatorController::class, 'saveEntries'])->name('indicators.entries.store');
    Route::delete('/indicators/{indicator}', [PersonalIndicatorController::class, 'destroy'])->name('indicators.destroy');

    Route::get('/cash-flow', [CashFlowController::class, 'index'])->name('cash-flow.index');
    Route::post('/cash-flow/assumptions', [CashFlowController::class, 'saveAssumptions'])->name('cash-flow.assumptions');

    Route::get('/reports/monthly', [ReportController::class, 'monthly'])->name('reports.monthly');
    Route::get('/reports/monthly/download', [ReportController::class, 'downloadPDF'])->name('reports.monthly.download');

    Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
    Route::put('/settings', [SettingController::class, 'update'])->name('settings.update');
});

require __DIR__.'/auth.php';
