<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $categories = Category::query()
            ->withCount('products')
            ->with('parent:id,name')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return Inertia::render('admin/AdminCategories', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:55',
                'unique:categories,name',
            ],
            'description' => [
                'nullable',
                'string',
                'max:255',
            ],
            'parent_id' => [
                'nullable',
                'exists:categories,id',
            ],
            'visible' => [
                'required',
                'boolean',
            ],
        ], [
            'name.required' => 'Please input category name.',
            'name.max' => 'Category name cannot exceed 55 characters.',
            'name.unique' => 'This category name already exists.',
            'description.max' => 'Category description cannot exceed 255 characters.',
            'parent_id.exists' => 'The selected parent category does not exist.',
        ]);

         $validated['slug'] = Str::slug($validated['name']);

        Category::create($validated);

        return redirect()
            ->route('admin.categories.index')
            ->with('success', 'Category created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:55',
                Rule::unique('categories', 'name')->ignore($category->id),
            ],
            'description' => [
                'nullable',
                'string',
                'max:255',
            ],
            'parent_id' => [
                'nullable',
                'exists:categories,id',
                Rule::notIn([$category->id]),
            ],
            'visible' => [
                'required',
                'boolean',
            ],
        ], [
            'name.required' => 'Please input category name.',
            'name.max' => 'Category name cannot exceed 55 characters.',
            'name.unique' => 'This category name already exists.',
            'description.max' => 'Category description cannot exceed 255 characters.',
            'parent_id.exists' => 'The selected parent category does not exist.',
            'parent_id.not_in' => 'A category cannot be its own parent.',
        ]);

        $validated['slug'] = Str::slug($validated['name']);

        $category->update($validated);

        return redirect()
            ->route('admin.categories.index')
            ->with('success', 'Category updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        // Nu permitem ștergerea unei categorii care are produse.
        if ($category->products()->exists()) {
            return redirect()
                ->route('admin.categories.index')
                ->with('error', 'This category has associated products.');
        }

        // Nu permitem ștergerea unei categorii care are subcategorii.
        if ($category->children()->exists()) {
            return redirect()
                ->route('admin.categories.index')
                ->with('error', 'This category has subcategories.');
        }

        $category->delete();

        return redirect()
            ->route('admin.categories.index')
            ->with('success', 'Category deleted successfully.');
    }
}
