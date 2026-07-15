<?php

namespace App\Http\Controllers;

use App\Models\PaymentMethod;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentMethodController extends Controller
{
    public function index(Request $request)
    {
        $paymentMethods = PaymentMethod::where('user_id', $request->user()->id)
            ->orWhere('is_system', true)
            ->orderBy('name')
            ->get();

        return Inertia::render('PaymentMethods/Index', [
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
        ]);

        PaymentMethod::create([
            'user_id' => $request->user()->id,
            'name' => $validated['name'],
        ]);

        return redirect()->back()->with('success', 'Método de pago creado correctamente.');
    }

    public function update(Request $request, PaymentMethod $paymentMethod)
    {
        if ($paymentMethod->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
        ]);

        $paymentMethod->update($validated);

        return redirect()->back()->with('success', 'Método de pago actualizado correctamente.');
    }

    public function destroy(Request $request, PaymentMethod $paymentMethod)
    {
        if ($paymentMethod->user_id !== $request->user()->id) {
            abort(403);
        }

        $paymentMethod->delete();

        return redirect()->back()->with('success', 'Método de pago eliminado correctamente.');
    }
}
