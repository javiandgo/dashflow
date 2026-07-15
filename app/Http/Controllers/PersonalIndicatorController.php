<?php

namespace App\Http\Controllers;

use App\Models\IndicatorEntry;
use App\Models\PersonalIndicator;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PersonalIndicatorController extends Controller
{
    public function index(Request $request)
    {
        $month = $request->input('month', now()->format('Y-m'));

        $indicators = PersonalIndicator::where('user_id', $request->user()->id)
            ->with(['indicatorEntries' => function ($query) use ($month) {
                $query->whereYear('entry_date', substr($month, 0, 4))
                    ->whereMonth('entry_date', substr($month, 5, 2))
                    ->orderBy('entry_date');
            }])
            ->orderBy('name')
            ->get();

        return Inertia::render('Indicators/Index', [
            'indicators' => $indicators,
            'month' => $month,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:numeric,boolean,rating,custom'],
            'icon' => ['nullable', 'string', 'max:50'],
        ]);

        PersonalIndicator::create([
            'user_id' => $request->user()->id,
            ...$validated,
        ]);

        return redirect()->back()->with('success', 'Indicador creado correctamente.');
    }

    public function destroy(Request $request, PersonalIndicator $indicator)
    {
        if ($indicator->user_id !== $request->user()->id) {
            abort(403);
        }

        $indicator->delete();

        return redirect()->back()->with('success', 'Indicador eliminado correctamente.');
    }

    public function saveEntries(Request $request)
    {
        $date = $request->input('date', now()->format('Y-m-d'));

        foreach ($request->except(['date', '_token']) as $indicatorId => $value) {
            $indicator = PersonalIndicator::find($indicatorId);
            if (!$indicator || $indicator->user_id !== $request->user()->id) {
                continue;
            }

            IndicatorEntry::updateOrCreate(
                [
                    'indicator_id' => $indicatorId,
                    'entry_date' => $date,
                ],
                ['value' => (string) $value],
            );
        }

        $month = substr($date, 0, 7);

        return redirect()->route('indicators.index', ['month' => $month])
            ->with('success', 'Registros guardados correctamente.');
    }
}
