<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingsRequest;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index(Request $request)
    {
        $settings = Setting::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['config' => []]
        );

        return Inertia::render('Settings/Index', [
            'settings' => $settings,
        ]);
    }

    public function update(UpdateSettingsRequest $request)
    {
        $settings = Setting::updateOrCreate(
            ['user_id' => $request->user()->id],
            ['config' => $request->validated()['config']]
        );

        return redirect()->back()->with('success', 'Configuración actualizada correctamente.');
    }
}
