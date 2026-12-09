<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SkillCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class SkillCategoryController extends Controller
{
    public function index()
    {
        $categories = SkillCategory::with(['skills' => fn ($q) => $q->orderBy('sort_order')])->orderBy('sort_order')->get();
        return response()->json(['success' => true, 'data' => $categories]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:120', 'unique:skill_categories,slug'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_visible' => ['nullable', 'boolean'],
        ]);
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['name']);
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['is_visible'] = $validated['is_visible'] ?? true;
        $category = SkillCategory::create($validated);
        return response()->json(['success' => true, 'message' => 'Category created.', 'data' => $category], 201);
    }

    public function update(Request $request, SkillCategory $skillCategory)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:120', Rule::unique('skill_categories', 'slug')->ignore($skillCategory->id)],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_visible' => ['nullable', 'boolean'],
        ]);
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['name']);
        $skillCategory->update($validated);
        return response()->json(['success' => true, 'message' => 'Category updated.', 'data' => $skillCategory]);
    }

    public function destroy(SkillCategory $skillCategory)
    {
        $skillCategory->delete();
        return response()->json(['success' => true, 'message' => 'Category deleted.']);
    }
}
