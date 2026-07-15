<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $categories = Category::where('user_id', $request->user()->id)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return Inertia::render('Categories/Index', [
            'categories' => $categories,
        ]);
    }

    public function store(StoreCategoryRequest $request)
    {
        Category::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        return redirect()->back()->with('success', 'Categoría creada correctamente.');
    }

    public function update(StoreCategoryRequest $request, Category $category)
    {
        if ($category->user_id !== $request->user()->id) {
            abort(403);
        }

        $category->update($request->validated());

        return redirect()->back()->with('success', 'Categoría actualizada correctamente.');
    }

    public function destroy(Request $request, Category $category)
    {
        if ($category->user_id !== $request->user()->id) {
            abort(403);
        }

        if ($category->movements()->exists()) {
            return redirect()->back()->with('error', 'No se puede eliminar una categoría con movimientos asociados.');
        }

        $category->delete();

        return redirect()->back()->with('success', 'Categoría eliminada correctamente.');
    }
}
