<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Public\ProfileController as PublicProfileController;
use App\Http\Controllers\Api\Public\ProjectController as PublicProjectController;
use App\Http\Controllers\Api\Public\SkillController as PublicSkillController;
use App\Http\Controllers\Api\Public\ServiceController as PublicServiceController;
use App\Http\Controllers\Api\Public\ContactController as PublicContactController;
use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Api\Admin\SkillCategoryController;
use App\Http\Controllers\Api\Admin\SkillController as AdminSkillController;
use App\Http\Controllers\Api\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Api\Admin\ProfileController as AdminProfileController;
use App\Http\Controllers\Api\Admin\MessageController;

Route::get('/health', function () {
    return response()->json(['success' => true, 'message' => 'API is running.']);
});

Route::get('/profile', [PublicProfileController::class, 'show']);
Route::get('/skills', [PublicSkillController::class, 'index']);
Route::get('/services', [PublicServiceController::class, 'index']);
Route::get('/projects', [PublicProjectController::class, 'index']);
Route::get('/projects/{slug}', [PublicProjectController::class, 'show']);
Route::post('/contact', [PublicContactController::class, 'store'])->middleware('throttle:10,1');

Route::prefix('admin')->group(function () {
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');

    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::get('/dashboard', [DashboardController::class, 'index']);

        Route::get('/profile', [AdminProfileController::class, 'show']);
        Route::put('/profile', [AdminProfileController::class, 'update']);

        Route::apiResource('projects', AdminProjectController::class);
        Route::apiResource('skill-categories', SkillCategoryController::class)->except(['show']);
        Route::apiResource('skills', AdminSkillController::class)->except(['show']);
        Route::apiResource('services', AdminServiceController::class);

        Route::get('/messages', [MessageController::class, 'index']);
        Route::get('/messages/{message}', [MessageController::class, 'show']);
        Route::patch('/messages/{message}/read', [MessageController::class, 'markRead']);
        Route::delete('/messages/{message}', [MessageController::class, 'destroy']);
    });
});
