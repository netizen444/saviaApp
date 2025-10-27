<?php

namespace App\Http\Controllers;

use App\Models\ManualGrade;
use Illuminate\Http\Request;

class ManualGradeController extends Controller
{
    public function addManualGrade(Request $request, $studentId)
    {
        $validated = $request->validate([
            'subject' => 'required|string',
            'assessment_type' => 'nullable|string',
            'grade' => 'required|numeric|min:0|max:5',
            'comments' => 'nullable|string',
        ]);

        $grade = ManualGrade::create([
            'student_id' => $studentId,
            'professor_id' => auth()->id(),
            'subject' => $validated['subject'],
            'assessment_type' => $validated['assessment_type'],
            'grade' => $validated['grade'],
            'comments' => $validated['comments'],
        ]);

        return response()->json([
            'message' => '✅ Nota registrada correctamente',
            'grade' => $grade,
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

}
