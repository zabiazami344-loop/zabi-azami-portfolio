<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::with('category')->orderBy('skill_category_id')->orderBy('sort_order')->get();
        return response()->json(['success' => true, 'data' => $skills]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'skill_category_id' => ['required', 'exists:skill_categories,id'],
            'name' => ['required', 'string', 'max:100', Rule::unique('skills', 'name')->where('skill_category_id', $request->input('skill_category_id'))],
            'icon' => ['nullable', 'string', 'max:100'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_visible' => ['nullable', 'boolean'],
        ]);
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['is_visible'] = $validated['is_visible'] ?? true;
        $skill = Skill::create($validated);
        return response()->json(['success' => true, 'message' => 'Skill created.', 'data' => $skill->load('category')], 201);
    }

    public function update(Request $request, Skill $skill)
    {
        $categoryId = $request->input('skill_category_id', $skill->skill_category_id);
        $validated = $request->validate([
            'skill_category_id' => ['required', 'exists:skill_categories,id'],
            'name' => ['required', 'string', 'max:100', Rule::unique('skills', 'name')->where('skill_category_id', $categoryId)->ignore($skill->id)],
            'icon' => ['nullable', 'string', 'max:100'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_visible' => ['nullable', 'boolean'],
        ]);
        $skill->update($validated);
        return response()->json(['success' => true, 'message' => 'Skill updated.', 'data' => $skill->load('category')]);
    }

    public function destroy(Skill $skill)
    {
        $skill->delete();
        return response()->json(['success' => true, 'message' => 'Skill deleted.']);
    }
}
