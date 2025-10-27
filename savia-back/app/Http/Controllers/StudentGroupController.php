<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class StudentGroupController extends Controller
{
    // Lista los grupos de un estudiante
    public function getGroups($studentId)
    {
        $student = User::findOrFail($studentId);

        $groups = $student->groups()
            ->select('groups.id', 'groups.name', 'groups.subject', 'groups.code', 'groups.start_date', 'groups.end_date')
            ->get();

        return response()->json(['groups' => $groups]);
    }

    // Muestra detalles de un grupo en particular
    public function getGroupDetails($studentId, $groupId)
    {
        $student = User::findOrFail($studentId);

        $group = $student->groups()
            ->where('groups.id', $groupId)
            ->with('user_id') // 👈 importante para traer el profe
            ->first();

        if (!$group) {
            return response()->json(['message' => 'Grupo no encontrado'], 404);
        }

        return response()->json(['group' => $group]);
    }
}
