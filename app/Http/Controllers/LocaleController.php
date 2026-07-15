<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LocaleController extends Controller
{
    public function update(Request $request)
    {
        $validated = $request->validate([
            'locale' => 'required|in:es,en',
        ]);

        if ($request->user()) {
            $request->user()->update(['locale' => $validated['locale']]);
        }

        app()->setLocale($validated['locale']);

        return redirect()->back();
    }
}
