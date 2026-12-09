<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\Service;
use App\Models\Skill;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'stats' => [
                    'projects' => Project::count(),
                    'skills' => Skill::count(),
                    'services' => Service::count(),
                    'messages' => ContactMessage::count(),
                    'unread_messages' => ContactMessage::where('is_read', false)->count(),
                ],
                'recent_messages' => ContactMessage::query()
                    ->latest()
                    ->limit(5)
                    ->get(['id', 'name', 'email', 'subject', 'is_read', 'created_at']),
            ],
        ]);
    }
}
