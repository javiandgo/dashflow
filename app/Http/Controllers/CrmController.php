<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCrmContactRequest;
use App\Models\CrmContact;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CrmController extends Controller
{
    public function create()
    {
        return Inertia::render('Crm/Form');
    }

    public function edit(Request $request, CrmContact $crmContact)
    {
        if ($crmContact->user_id !== $request->user()->id) {
            abort(403);
        }

        return Inertia::render('Crm/Form', [
            'crmContact' => $crmContact,
        ]);
    }

    public function index(Request $request)
    {
        $contacts = CrmContact::where('user_id', $request->user()->id)
            ->orderBy('name')
            ->get();

        return Inertia::render('Crm/Index', [
            'contacts' => $contacts,
        ]);
    }

    public function store(StoreCrmContactRequest $request)
    {
        CrmContact::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        return redirect()->back()->with('success', 'Contacto creado correctamente.');
    }

    public function update(StoreCrmContactRequest $request, CrmContact $crm)
    {
        if ($crm->user_id !== $request->user()->id) {
            abort(403);
        }

        $crm->update($request->validated());

        return redirect()->back()->with('success', 'Contacto actualizado correctamente.');
    }

    public function destroy(Request $request, CrmContact $crm)
    {
        if ($crm->user_id !== $request->user()->id) {
            abort(403);
        }

        $crm->delete();

        return redirect()->back()->with('success', 'Contacto eliminado correctamente.');
    }
}
