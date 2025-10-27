<?php

namespace App\Http\Controllers;

use App\Http\Requests\Media\StoreMediaRequest;
use App\Http\Requests\Media\UpdateMediaRequest;
use App\Models\Media;
use App\Services\MediaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MediaController extends Controller
{
    protected $mediaService;

    public function __construct(MediaService $mediaService)
    {
        $this->mediaService = $mediaService;
    }

    public function index(): JsonResponse
    {
        $media = $this->mediaService->getAll();

        return response()->json([
            'status' => 'success',
            'data' => $media
        ]);
    }

    public function store(StoreMediaRequest $request): JsonResponse
    {
        $media = $this->mediaService->store($request->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'Media creada correctamente.',
            'data' => $media,
        ], 201);
    }

    public function show(Media $media): JsonResponse
    {
        $data = $this->mediaService->getByIdWithRelations($media);

        return response()->json([
            'status' => 'success',
            'data' => $data,
        ]);
    }

public function upload(Request $request): JsonResponse
{
    // Valida que el archivo y los campos polimórficos existan
    $request->validate([
        'file' => 'required|file|mimes:jpeg,png,jpg,gif|max:5120', 
        'attachable_type' => 'required|string', // AHORA PIDE 'attachable_type'
        'attachable_id' => 'required|integer',   // Y 'attachable_id'
    ]);
    
    // 1. Lógica de subida al disco (que ya tienes)
    $file = $request->file('file');
    $path = $file->storeAs('profiles', $file->hashName(), 'public'); 

    // 2. CREACIÓN DEL REGISTRO EN LA BASE DE DATOS USANDO EL SERVICIO
    $mediaData = [
        'path' => $path,
        'filename' => $file->getClientOriginalName(),
        'mime_type' => $file->getClientMimeType(),
        'type' => 'profile_image', // Define un tipo
        'size' => $file->getSize(),
        'uploaded_by_user_id' => Auth::id(), // Asegúrate de importar Auth
        'attachable_type' => $request->attachable_type,
        'attachable_id' => $request->attachable_id,
    ];
    
    // Llama al servicio para crear el registro
    $media = $this->mediaService->store($mediaData); 

    return response()->json([
        'status' => 'success',
        'message' => 'Archivo subido y registrado correctamente.',
        'data' => $media, // Retorna el objeto Media completo, incluyendo el ID
    ]);
}

    public function update(UpdateMediaRequest $request, Media $media): JsonResponse
    {
        $updated = $this->mediaService->update($media, $request->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'Media actualizada correctamente.',
            'data' => $updated->fresh(),
        ]);
    }

    public function destroy(Media $media): JsonResponse
    {
        $this->mediaService->delete($media);

        return response()->json([
            'status' => 'success',
            'message' => 'Media eliminada correctamente.',
        ]);
    }
}
