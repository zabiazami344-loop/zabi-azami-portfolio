<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Profile;

class ProfileController extends Controller
{
    public function show()
    {
        $profile = Profile::with(['socialLinks' => fn ($q) => $q->where('is_visible', true)->orderBy('sort_order')])->first();

        if (! $profile) {
            return response()->json([
                'success' => true,
                'data' => null,
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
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
                'social_links' => $profile->socialLinks->map(fn ($link) => [
                    'id' => $link->id,
                    'platform' => $link->platform,
                    'url' => $link->url,
                    'icon' => $link->icon,
                ])->values(),
            ],
        ]);
    }
}
