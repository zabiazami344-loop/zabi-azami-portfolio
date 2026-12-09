<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\SkillCategory;

class SkillController extends Controller
{
    public function index()
    {
        $categories = SkillCategory::query()
            ->where('is_visible', true)
            ->orderBy('sort_order')
            ->with(['skills' => fn ($q) => $q->where('is_visible', true)->orderBy('sort_order')])
            ->get();

        return response()->json([
            'success' => true,
            'data' => $categories->map(fn ($cat) => [
                'id' => $cat->id,
                'name' => $cat->name,
                'slug' => $cat->slug,
                'skills' => $cat->skills->map(fn ($skill) => [
                    'id' => $skill->id,
                    'name' => $skill->name,
                    'icon' => $skill->icon,
                ])->values(),
            ])->values(),
        ]);
    }
}
