<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectTechnology;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with('technologies')->orderByDesc('is_featured')->orderBy('sort_order')->latest()->get();
        return response()->json(['success' => true, 'data' => $projects->map(fn ($p) => $this->transform($p))->values()]);
    }

    public function store(Request $request)
    {
        $validated = $this->validateProject($request);
        $project = Project::create($this->projectData($validated));
        $this->syncTechnologies($project, $validated['technologies'] ?? []);
        $this->handleImage($request, $project);

        return response()->json(['success' => true, 'message' => 'Project created.', 'data' => $this->transform($project->load('technologies'))], 201);
    }

    public function show(Project $project)
    {
        return response()->json(['success' => true, 'data' => $this->transform($project->load('technologies'))]);
    }

    public function update(Request $request, Project $project)
    {
        $validated = $this->validateProject($request, $project->id);
        $project->update($this->projectData($validated));
        $this->syncTechnologies($project, $validated['technologies'] ?? []);
        $this->handleImage($request, $project);

        return response()->json(['success' => true, 'message' => 'Project updated.', 'data' => $this->transform($project->fresh('technologies'))]);
    }

    public function destroy(Project $project)
    {
        if ($project->cover_image_path) {
            Storage::disk('public')->delete($project->cover_image_path);
        }
        $project->delete();
        return response()->json(['success' => true, 'message' => 'Project deleted.']);
    }

    private function validateProject(Request $request, ?int $ignoreId = null): array
    {
        $slugRule = Rule::unique('projects', 'slug');
        if ($ignoreId) $slugRule->ignore($ignoreId);

        return $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['nullable', 'string', 'max:200', $slugRule],
            'short_description' => ['required', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'live_url' => ['nullable', 'url', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'published_at' => ['nullable', 'date'],
            'technologies' => ['nullable', 'array'],
            'technologies.*' => ['string', 'max:100'],
            'cover_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);
    }

    private function projectData(array $validated): array
    {
        $title = $validated['title'];
        $slug = $validated['slug'] ?? Str::slug($title);
        $isPublished = (bool) ($validated['is_published'] ?? false);

        return [
            'title' => $title,
            'slug' => $slug,
            'short_description' => $validated['short_description'],
            'description' => $validated['description'] ?? null,
            'github_url' => $validated['github_url'] ?? null,
            'live_url' => $validated['live_url'] ?? null,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_published' => $isPublished,
            'sort_order' => $validated['sort_order'] ?? 0,
            'published_at' => $validated['published_at'] ?? ($isPublished ? now() : null),
        ];
    }

    private function syncTechnologies(Project $project, array $technologies): void
    {
        $project->technologies()->delete();
        foreach (array_values($technologies) as $index => $name) {
            $name = trim((string) $name);
            if ($name === '') continue;
            $project->technologies()->create(['name' => $name, 'sort_order' => $index]);
        }
    }

    private function handleImage(Request $request, Project $project): void
    {
        if (! $request->hasFile('cover_image')) return;
        if ($project->cover_image_path) {
            Storage::disk('public')->delete($project->cover_image_path);
        }
        $path = $request->file('cover_image')->store('projects', 'public');
        $project->update(['cover_image_path' => $path]);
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
            'is_published' => $project->is_published,
            'sort_order' => $project->sort_order,
            'published_at' => $project->published_at,
            'technologies' => $project->technologies->pluck('name')->values(),
            'created_at' => $project->created_at,
        ];
    }
}
