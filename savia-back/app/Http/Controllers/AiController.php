<?php

namespace App\Http\Controllers;

use App\Models\ManualGrade;
use App\Models\User;
use App\Services\BotService;
use Illuminate\Http\Request;

class AiController extends Controller
{
    protected $botService;

    public function __construct(BotService $botService)
    {
        $this->botService = $botService;
    }

    public function processText(Request $request)
    {
        $request->validate([
            'text' => 'required|string|max:255',
            'session_id' => 'required|string', // Asegúrate de que el front le envíe un ID de sesión
        ]);

        $prompt = $request->input('text');
        $sessionId = $request->input('session_id');

        try {
            // Llama a tu BotService para generar la respuesta
            $response = $this->botService->generateResponse($prompt, $sessionId);

            return response()->json([
                'status' => 'success',
                'message' => 'Respuesta de IA generada con éxito.',
                'response' => $response,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error al comunicarse con la API de IA.',
                'details' => $e->getMessage()
            ], 500);
        }
    }

        public function analyzeStudent(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:users,id',
        ]);

        $studentId = $request->input('student_id');
        $professorId = auth()->id();

        // Verificar que el profesor tenga permiso (opcional: mejora con policies)
        $student = User::findOrFail($studentId);
        if (!$student->hasRole('estudiante')) {
            return response()->json(['error' => 'El usuario no es un estudiante'], 403);
        }

        // Obtener todas las notas manuales del estudiante
        $grades = ManualGrade::where('student_id', $studentId)
            ->where('professor_id', $professorId) // solo sus propias notas
            ->get();

        if ($grades->isEmpty()) {
            return response()->json([
                'analysis' => 'No hay notas registradas para este estudiante aún. Registra algunas notas primero para que AIDU pueda ofrecer recomendaciones.'
            ]);
        }

        // Calcular estadísticas básicas
        $subjects = $grades->pluck('subject')->unique()->values()->implode(', ');
        $avg = round($grades->avg('grade'), 2);
        $count = $grades->count();
        $lowest = $grades->min('grade');
        $highest = $grades->max('grade');

        // Formatear historial para el LLM
        $gradeDetails = $grades->map(function ($g) {
            return "- {$g->subject} ({$g->assessment_type}): {$g->grade}" . ($g->comments ? " — {$g->comments}" : "");
        })->implode("\n");

        // Prompt enriquecido
        $context = "Eres AIDU, un asistente educativo empático y ético. Analiza los datos académicos de un estudiante y ofrece recomendaciones útiles para el profesor.\n\n";
        $context .= "Nombre del estudiante: {$student->name}\n";
        $context .= "Materias evaluadas: {$subjects}\n";
        $context .= "Total de notas: {$count}\n";
        $context .= "Promedio: {$avg}\n";
        $context .= "Nota más baja: {$lowest}\n";
        $context .= "Nota más alta: {$highest}\n";
        $context .= "Historial detallado:\n{$gradeDetails}\n\n";

        $prompt = $context . "Basado en estos datos, ¿qué recomendaciones pedagógicas específicas le darías al profesor para apoyar a este estudiante? Sé constructivo, práctico y empático.";

        // Generar respuesta con IA
        $sessionId = "prof_{$professorId}_stud_{$studentId}";
        $response = $this->botService->generateResponse($prompt, $sessionId);

        return response()->json([
            'analysis' => $response,
            'stats' => compact('avg', 'count', 'lowest', 'highest', 'subjects')
        ]);
    }




    public function tutoringAgent(Request $request)
    {
        $request->validate([
            'topic' => 'required|string',
            'student_response' => 'required|string',
            'student_name' => 'required|string',
            'session_id' => 'required|string',
        ]);

        $topic = $request->input('topic');
        $responseText = $request->input('student_response');
        $name = $request->input('student_name');
        $sessionId = $request->input('session_id');

        // Prompt específico para el agente de tutoría
        $prompt = "
    Eres un tutor inteligente llamado AIDU. Tu tarea es analizar la respuesta de un estudiante a una pregunta diagnóstica sobre el tema: '{$topic}'.

    La respuesta del estudiante es:
    \"{$responseText}\"

    Genera **exactamente tres partes**, en este orden y formato:

    1. **Diagnóstico explicado**: Identifica qué entendió bien y qué confunde o le falta. Sé específico, educativo y amable.
    2. **Recomendación de recurso**: Sugiere un título de recurso hipotético MUY específico (ej: 'Diferencia entre diseño arquitectónico e implementación - casos prácticos').
    3. **Mensaje motivacional personalizado**: Un mensaje breve a {$name} que normalice la dificultad, reconozca su esfuerzo y refuerce su capacidad.

    Responde **solo** con estas tres partes, separadas por líneas en blanco. No añadas introducciones, despedidas ni títulos.
    ";

        $aiResponse = $this->botService->generateResponse($prompt, $sessionId);

        // Opcional: parsear las 3 partes si quieres estructura JSON (pero para hackatón, texto es suficiente)
        return response()->json([
            'status' => 'success',
            'full_response' => $aiResponse,
        ]);
    }
}