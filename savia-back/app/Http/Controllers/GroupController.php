<?php

namespace App\Http\Controllers;

use App\Models\Group;
use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class GroupController extends Controller
{
        // 📌 Listar todos los grupos
    public function index()
    {
        try {
            $groups = Group::with('teacher')->get(); // si tienes relación con el profesor
            return response()->json($groups, 200);
        } catch (\Throwable $e) {
            Log::error("Error en GroupController@index: {$e->getMessage()}");
            return response()->json([
                'status' => 'error',
                'message' => 'No se pudieron obtener los grupos.'
            ], 500);
        }
    }

    // ✅ Crear un grupo (solo profesor)
    public function store(Request $request)
    {
        $user = Auth::user();

        if (!$user->hasRole(['profesor', 'admin', 'superadmin'])) {
            return response()->json(['error' => 'No tienes permiso para crear grupos'], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'description' => 'nullable|string',
            'code' => 'required|string|unique:groups,code',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $group = Group::create([
            ...$validated,
            'profesor_id' => $user->id,
            'status' => 'active',
        ]);

        return response()->json([
            'message' => 'Grupo creado correctamente',
            'group' => $group
        ], 201);
    }

    public function show($id)
    {
        $group = Group::with('students')->find($id);

        if (!$group) {
            return response()->json([
                'message' => 'Grupo no encontrado',
            ], 404);
        }

        return response()->json([
            'group' => $group,
            'members' => $group->students,
        ]);
    }



    // ✅ Ver grupos creados por el profesor
    public function myGroups()
    {
        $user = Auth::user();

        if (!$user->hasRole(['profesor', 'admin', 'superadmin'])) {
            return response()->json(['error' => 'Solo los profesores pueden listar sus grupos'], 403);
        }

        $groups = Group::where('profesor_id', $user->id)->with('estudiantes')->get();

        return response()->json($groups);
    }

    // ✅ Agregar estudiantes a un grupo
    
    public function addStudent(Request $request, Group $group)
    {
        $request->validate([
            'student_id' => 'required|exists:users,id',
        ]);

        // Evitar duplicados
        if ($group->students()->where('user_id', $request->student_id)->exists()) {
            return response()->json([
                'status' => 'warning',
                'message' => 'El estudiante ya pertenece a este grupo.'
            ], 409);
        }

        $group->students()->attach($request->student_id);

        return response()->json([
            'status' => 'success',
            'message' => 'Estudiante agregado correctamente.'
        ]);
    }

    // ✅ Quitar estudiante del grupo
        public function removeStudent(Group $group, User $student)
        {
            $group->students()->detach($student->id);

            return response()->json([
                'status' => 'success',
                'message' => 'Estudiante eliminado del grupo.'
            ]);
        }

    // ✅ Estudiante se une mediante código
    public function joinGroup(Request $request)
    {
        $request->validate([
            'code' => 'required|string|exists:groups,code',
        ]);

        $user = $request->user(); // estudiante autenticado
        $group = Group::where('code', $request->code)->first();

        // Verificamos si ya pertenece
        if ($group->students()->where('users.id', $user->id)->exists()) {
            return response()->json(['message' => 'Ya perteneces a este grupo'], 400);
        }

        // Lo agregamos al grupo
        $group->students()->attach($user->id);

        return response()->json([
            'message' => 'Te has unido correctamente al grupo: ' . $group->name,
            'group' => $group
        ], 200);
    }

    // ✅ Ver estudiantes de un grupo (solo profesor)
    public function getStudents($id)
    {
        $group = Group::with('students')->findOrFail($id);
        return response()->json([
            'data' => $group->students
        ]);
    }

}
