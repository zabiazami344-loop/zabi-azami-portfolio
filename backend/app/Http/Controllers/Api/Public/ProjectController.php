<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::query()
            ->where('is_published', true)
            ->with('technologies')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderByDesc('published_at')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $projects->map(fn ($project) => $this->transform($project))->values(),
        ]);
    }

    public function show(string $slug)
    {
        $project = Project::query()
            ->where('is_published', true)
            ->where('slug', $slug)
            ->with('technologies')
            ->first();

        if (! $project) {
            return response()->json([
                'success' => false,
                'message' => 'Project not found.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $this->transform($project),
        ]);
    }

    private function transform(Project $project): array
    {
        return [
            'id' => $project->id,
            'title' => $project->title,
            'slug' => $project->slug,
            'short_description' => $project->short_description,
            'description' => $project->description,
            'cover_image_url' => $project->cover_image_path ? asset('storage/' . $project->cover_image_path) : null,
            'github_url' => $project->github_url,
            'live_url' => $project->live_url,
            'is_featured' => $project->is_featured,
            'sort_order' => $project->sort_order,
            'published_at' => $project->published_at,
            'technologies' => $project->technologies->pluck('name')->values(),
        ];
    }
}
