<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProfileRequest;
use App\Models\Profile;
use App\Services\MediaService;
use App\Services\ProfileService;
use Dotenv\Exception\ValidationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProfileController extends Controller
{
    protected $profileService;
    protected $mediaService; // 💡 Propiedad AÑADIDA

    // 💡 Ambos servicios inyectados
    public function __construct(ProfileService $profileService, MediaService $mediaService) 
    {
        $this->profileService = $profileService;
        $this->mediaService = $mediaService; // 💡 Asignación AÑADIDA
    }

    public function index(): JsonResponse
    {
        $profiles = $this->profileService->getAll()->load('attachable');

        return response()->json([
            'status' => 'success',
            'data' => $profiles
        ]);
    }

public function store(StoreProfileRequest $request): JsonResponse
    {
        // 1. Obtén los datos validados del request
        $validatedData = $request->validated();
        
        // 2. Asocia el perfil al usuario autenticado
        $validatedData['user_id'] = Auth::user()->id; // <-- Asocia al usuario logueado

        // 3. Crea el perfil
        $profile = Profile::create($validatedData);

        return response()->json([
            'status' => 'success',
            'message' => 'Perfil creado correctamente.',
            'data' => $profile->load('attachable'),
        ], 201);
    }

    public function show(Request $request): JsonResponse
    {
        $user = Auth::user();

        // 1. Intentar cargar el perfil existente
        $profile = $user->profile; 
        
        // 2. Si no existe, crearlo automáticamente (con valores por defecto)
        if (!$profile) {
            $profile = Profile::create(['user_id' => $user->id]);
            // Opcional: Registrar un Log si esto sucede para hacer seguimiento
            \Illuminate\Support\Facades\Log::info("Perfil creado automáticamente para el usuario ID: {$user->id}");
        }

        // 3. Cargar la relación 'attachable' y responder
        $profile->load('attachable');

        return response()->json([
            'status' => 'success',
            'data' => $profile,
        ]);
    }

    public function update(Request $request)
    {
        try {
            // Validar los datos de la solicitud
            $validatedData = $request->validate([
                'nickname' => 'nullable|string|max:255',
                'gender' => 'nullable|string|max:50',
                'description' => 'nullable|string',
                'cyclist_type' => 'nullable|string|max:50',
            ]);

            // Obtener el usuario autenticado
            $user = Auth::user();

            if (!$user) {
                return response()->json(['message' => 'Usuario no autenticado.'], 401);
            }

            // Actualizar el perfil del usuario
            $user->profile->update($validatedData);

            // Marcar el perfil como completo
            $user->profile->is_complete = true;
            $user->profile->save();

            // Cargar las relaciones (perfil y roles) para la respuesta
                        $userWithRelations = $user->load([
                'profile' => function ($query) {
                    $query->with('attachable'); // 💡 CARGA INMEDIATA DE LA IMAGEN DEL PERFIL
                }, 
                'roles'
            ]);

            return response()->json([
                'status' => 'success',
                'message' => 'Perfil actualizado con éxito.',
                'user' => $userWithRelations
            ], 200);

        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al actualizar el perfil.', 'error' => $e->getMessage()], 500);
        }
    }

    public function destroy(Profile $profile): JsonResponse
    {
        $this->profileService->delete($profile);

        return response()->json([
            'status' => 'success',
            'message' => 'Perfil eliminado correctamente.',
        ]);
    }

    /**
     * Obtiene el perfil de cualquier usuario por ID.
     * Mapea a: GET /v1/profile/{id}
     */
public function showProfileById(int $id): JsonResponse
{
    // Usamos la relación 'attachable' que definimos en el modelo
    $profile = Profile::with('attachable')->find($id); 

    if (!$profile) {
        return response()->json([
            'status' => 'error',
            'message' => 'Perfil no encontrado.'
        ], 404);
    }

    // Si el perfil no tiene attachable, la propiedad 'attachable' será null, lo cual es correcto.
    return response()->json([
        'status' => 'success',
        'data' => $profile, 
    ]);
}

/**
 * Actualiza el perfil de cualquier usuario por ID.
 * Mapea a: PUT /v1/profile/{id}
 */
public function updateProfileById(Request $request, int $id): JsonResponse
{
    // ... (Verificaciones 1 y 2)
    $profile = Profile::find($id);

    if (!$profile) {
        return response()->json(['message' => 'Perfil no encontrado.'], 404);
    }
    
    // 2. Verifica permisos
    if (Auth::user()->id !== $profile->user_id && !Auth::user()->hasRole('super_admin')) {
        return response()->json(['message' => 'No tienes permiso para editar este perfil.'], 403);
    }

    try {
        // 3. Validar los datos
        $validatedData = $request->validate([
            'nickname' => 'nullable|string|max:255',
            'gender' => 'nullable|string|max:50',
            'bio' => 'nullable|string',
            'birth_date' => 'nullable|date',
            'attachable' => 'nullable', // Ya no validamos como entero, solo recibimos el campo.
            'is_complete' => 'boolean'
        ]);
        
        // 4. ELIMINA la lógica de 'medattachableia_id' para evitar el error de columna desconocida.
        // Solo eliminamos el campo 'attachable' de los datos a actualizar, ya que es un campo de relación.
        unset($validatedData['attachable']); 
        
        // 5. Actualizar el perfil solo con los campos directos de la tabla `profiles`.
        $profile->update($validatedData); // No se necesita $profile->save() después de update

        // 6. Retornar el perfil actualizado con su attachable (usando el nombre de relación correcto).
        return response()->json([
            'status' => 'success',
            'message' => 'Perfil actualizado con éxito.',
            // Asegúrate de usar el nombre de relación correcto (attachable o attachable)
            'data' => $profile->load('attachable') 
        ], 200);

    } catch (\Exception $e) {
        // ¡REVISA LOS LOGS SI ESTO FALLA OTRA VEZ!
        return response()->json(['message' => 'Error al actualizar el perfil.', 'error' => $e->getMessage()], 500);
    }
}


    public function uploadProfileMedia(Request $request, int $id): JsonResponse
    {
        // 1. Busca el perfil
        $profile = Profile::find($id);
        
        // ... (Verificaciones de perfil y permisos) ...

        // 2. Valida que el archivo esté presente
        $request->validate(['file' => 'required|file']);

        try {
            // 3. Modifica la Request para incluir los campos polimórficos que MediaController necesita.
            $request->merge([
                'attachable_type' => Profile::class, // 💡 CORREGIDO
                'attachable_id' => $profile->id,     // 💡 CORREGIDO
                // 'file' ya está en la request
            ]);

            // 4. Llama directamente al método upload del MediaController
            $mediaController = new MediaController($this->mediaService); // Debes pasar el servicio si lo inyectas
            $response = $mediaController->upload($request); 
            $content = json_decode($response->getContent(), true);

            if ($response->getStatusCode() !== 200 || $content['status'] !== 'success') {
                // Lanza una excepción si la subida falló
                throw new \Exception('Fallo al subir media: ' . ($content['message'] ?? 'Error desconocido'));
            }
            

            return response()->json([
                'status' => 'success',
                'message' => 'Imagen subida y registrada correctamente.',
                'data' => $content['data'] // El objeto Media con su ID
            ], 200);
            
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al subir la imagen.', 'error' => $e->getMessage()], 500);
        }
    }
}
