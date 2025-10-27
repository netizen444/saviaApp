<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AiController;
use App\Http\Controllers\GroupController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\ProfessorStudentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StudentGroupController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

//Public routes
Route::post('auth/login', [AuthController::class, 'login']);
Route::post('auth/register', [RegisterController::class, 'register']);

Route::middleware('auth:api')->group(function () {

    // user's authenticated data
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::post('auth/logout', [AuthController::class, 'logout']);

    // route protected by the middleware
    Route::middleware('role:super_admin,admin')->group(function () {
        Route::apiResource('roles', RoleController::class);
        Route::apiResource('users', UserController::class);
    });

    // function one to process text with AI
    Route::post('/process-text-ai', [AiController::class, 'processText']);

    // funtion two to analyze student data
    Route::post('/ai/analyze-student', [AiController::class, 'analyzeStudent']);
    
    Route::apiResource('groups', GroupController::class);
    Route::post('groups/{group}/add-student', [GroupController::class, 'addStudent']);
    Route::post('/groups/join', [GroupController::class, 'joinGroup']);
    Route::get('/groups/{id}/students', [GroupController::class, 'getStudents']);
    Route::get('/groups/{id}', [GroupController::class, 'show']);


    Route::get('/students', [ProfessorStudentController::class, 'index']);
    Route::post('/students/{id}/upload-grade-file', [ProfessorStudentController::class, 'uploadGradeFile']);
    Route::post('/students/{id}/comment', [ProfessorStudentController::class, 'addComment']);
    Route::get('/students/{id}/data', [ProfessorStudentController::class, 'getStudentData']);
    
    // Media upload route
    Route::post('/media/upload', [MediaController::class, 'upload']);
    
    Route::get('profile/{id}', [ProfileController::class, 'showProfileById']); // Resuelve GET /v1/profile/1
    Route::put('profile/{id}', [ProfileController::class, 'updateProfileById']);
    Route::post('profile/{id}/media', [ProfileController::class, 'uploadProfileMedia']);
    
    // Profile routes
    Route::get('profile', [ProfileController::class, 'show']);
    Route::put('profile', [ProfileController::class, 'update']);
    Route::post('profile', [ProfileController::class, 'store']);

    Route::post('/students/{id}/add-manual-grade', [ProfessorStudentController::class, 'addManualGrade']);
    Route::get('/students/{id}/manual-grades', [ProfessorStudentController::class, 'getManualGrades']);

    Route::get('/students/{id}/groups', [StudentGroupController::class, 'getGroups']);
    Route::get('/students/{id}/groups/{groupId}', [StudentGroupController::class, 'getGroupDetails']);

    Route::post('/tutoring-agent', [AiController::class, 'tutoringAgent']);
});
