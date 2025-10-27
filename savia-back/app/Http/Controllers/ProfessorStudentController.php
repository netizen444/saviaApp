<?php

namespace App\Http\Controllers;

use App\Models\GradeFile;
use App\Models\ManualGrade;
use App\Models\StudentComment;
use App\Models\User;
use Illuminate\Http\Request;

class ProfessorStudentController extends Controller
{
    public function index()
    {
        $students = User::whereHas('roles', function ($query) {
            $query->where('name', 'estudiante');
        })
        ->select('id', 'name', 'email')
        ->get();

        return response()->json([
            'data' => $students
        ]);
    }

    public function uploadGradeFile(Request $request, $id)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,pdf|max:2048',
        ]);

        $file = $request->file('file');
        $path = $file->store('grades', 'public');

        $type = $file->getClientOriginalExtension() === 'pdf' ? 'pdf' : 'excel';

        GradeFile::create([
            'student_id' => $id,
            'professor_id' => auth()->id(),
            'file_path' => $path,
            'file_type' => $type,
        ]);

        return response()->json(['message' => 'Archivo subido correctamente']);
    }

    public function addComment(Request $request, $id)
    {
        $request->validate(['comment' => 'required|string']);

        StudentComment::create([
            'student_id' => $id,
            'professor_id' => auth()->id(),
            'comment' => $request->comment,
        ]);

        return response()->json(['message' => 'Comentario agregado']);
    }

    public function getStudentData($id)
    {
        $files = GradeFile::where('student_id', $id)->latest()->get();
        $comments = StudentComment::where('student_id', $id)->latest()->get();

        return response()->json([
            'files' => $files,
            'comments' => $comments,
        ]);
    }

    public function getManualGrades($studentId)
    {
        $grades = ManualGrade::where('student_id', $studentId)
            ->with('professor:id,name')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'grades' => $grades,
        ]);
    }

    // Agregar una nota manual
    public function addManualGrade(Request $request, $studentId)
    {
        $validated = $request->validate([
            'subject' => 'required|string|max:255',
            'assessment_type' => 'required|string|max:255',
            'grade' => 'required|numeric|min:0|max:100',
            'comments' => 'nullable|string',
        ]);

        $grade = ManualGrade::create([
            'student_id' => $studentId,
            'professor_id' => auth()->id(),
            ...$validated,
        ]);

        return response()->json(['message' => 'Nota agregada correctamente', 'grade' => $grade]);
    }

}
