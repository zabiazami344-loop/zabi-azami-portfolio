<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index()
    {
        $messages = ContactMessage::latest()->get();
        return response()->json(['success' => true, 'data' => $messages]);
    }

    public function show(ContactMessage $message)
    {
        if (! $message->is_read) {
            $message->update(['is_read' => true, 'read_at' => now()]);
        }
        return response()->json(['success' => true, 'data' => $message]);
    }

    public function markRead(ContactMessage $message)
    {
        $message->update(['is_read' => true, 'read_at' => $message->read_at ?? now()]);
        return response()->json(['success' => true, 'message' => 'Message marked as read.', 'data' => $message]);
    }

    public function destroy(ContactMessage $message)
    {
        $message->delete();
        return response()->json(['success' => true, 'message' => 'Message deleted.']);
    }
}
