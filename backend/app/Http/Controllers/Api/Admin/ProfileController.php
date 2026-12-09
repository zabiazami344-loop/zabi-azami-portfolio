<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $profile = Profile::with('socialLinks')->first();
        return response()->json(['success' => true, 'data' => $this->transform($profile)]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'full_name' => ['nullable', 'string', 'max:200'],
            'title' => ['required', 'string', 'max:200'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'intro' => ['nullable', 'string'],
            'bio' => ['nullable', 'string'],
            'about_approach' => ['nullable', 'string'],
            'email_public' => ['nullable', 'email', 'max:150'],
            'location' => ['nullable', 'string', 'max:150'],
            'profile_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'social_links' => ['nullable', 'array'],
            'social_links.*.platform' => ['required_with:social_links', 'string', 'max:100'],
            'social_links.*.url' => ['required_with:social_links', 'string', 'max:255'],
            'social_links.*.icon' => ['nullable', 'string', 'max:100'],
            'social_links.*.is_visible' => ['nullable', 'boolean'],
        ]);

        $profile = Profile::first();
        if (! $profile) {
            $profile = new Profile(['user_id' => $request->user()->id]);
        }

        $profile->fill([
            'user_id' => $request->user()->id,
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'full_name' => $validated['full_name'] ?? ($validated['first_name'] . ' ' . $validated['last_name']),
            'title' => $validated['title'],
            'tagline' => $validated['tagline'] ?? null,
            'intro' => $validated['intro'] ?? null,
            'bio' => $validated['bio'] ?? null,
            'about_approach' => $validated['about_approach'] ?? null,
            'email_public' => $validated['email_public'] ?? null,
            'location' => $validated['location'] ?? null,
        ]);

        if ($request->hasFile('profile_image')) {
            if ($profile->profile_image_path) {
                Storage::disk('public')->delete($profile->profile_image_path);
            }
            $profile->profile_image_path = $request->file('profile_image')->store('profile', 'public');
        }

        $profile->save();

        if (array_key_exists('social_links', $validated)) {
            $profile->socialLinks()->delete();
            foreach (array_values($validated['social_links'] ?? []) as $index => $link) {
                $profile->socialLinks()->create([
                    'platform' => $link['platform'],
                    'url' => $link['url'],
                    'icon' => $link['icon'] ?? null,
                    'sort_order' => $index,
                    'is_visible' => $link['is_visible'] ?? true,
                ]);
            }
        }

        return response()->json(['success' => true, 'message' => 'Profile updated.', 'data' => $this->transform($profile->fresh('socialLinks'))]);
    }

    private function transform(?Profile $profile): ?array
    {
        if (! $profile) return null;
        return [
            'id' => $profile->id,
            'first_name' => $profile->first_name,
            'last_name' => $profile->last_name,
            'full_name' => $profile->full_name,
            'title' => $profile->title,
            'tagline' => $profile->tagline,
            'intro' => $profile->intro,
            'bio' => $profile->bio,
            'about_approach' => $profile->about_approach,
            'profile_image_url' => $profile->profile_image_path ? asset('storage/' . $profile->profile_image_path) : null,
            'email_public' => $profile->email_public,
            'location' => $profile->location,
            'social_links' => $profile->socialLinks()->orderBy('sort_order')->get()->map(fn ($l) => [
                'id' => $l->id,
                'platform' => $l->platform,
                'url' => $l->url,
                'icon' => $l->icon,
                'sort_order' => $l->sort_order,
                'is_visible' => $l->is_visible,
            ])->values(),
        ];
    }
}
