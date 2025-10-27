<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Hash;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class RegisterController extends Controller
{
    /**
     * Registra un nuevo usuario y le asigna el rol seleccionado (profesor o estudiante).
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function register(Request $request): JsonResponse
    {
        try {
            // 1. Validar los datos del formulario, incluyendo el campo 'role'
            $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'password' => 'required|string|min:8|confirmed',
                // Validación estricta: el rol debe ser 'profesor' o 'estudiante' y existir en la BD.
                'role' => 'required|string|in:profesor,estudiante|exists:roles,name',
            ]);

            // 2. Encontrar el objeto Role basado en la selección
            $selectedRole = Role::where('name', $request->role)->first();

            // Esto solo ocurriría si la validación 'exists' fallara por alguna razón,
            // pero es un buen control de seguridad.
            if (!$selectedRole) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'El rol seleccionado no es válido o no existe.',
                ], 400);
            }

            // 3. Crear el nuevo usuario (sin 'role_id' en la tabla users)
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                // Se elimina 'role_id' ya que usas una tabla pivote
            ]);

            // 4. Asignar el rol usando la relación muchos a muchos
            $user->roles()->attach($selectedRole->id);

            // 5. Autenticar y devolver el token
            $token = auth('api')->login($user);
            $user->load('roles'); // Recargar roles para la respuesta

            return response()->json([
                'status' => 'success',
                'message' => 'Usuario registrado y autenticado con éxito',
                'user' => $user,
                'access_token' => $token,
                'token_type' => 'bearer',
                'expires_in' => auth('api')->factory()->getTTL() * 60,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        }
    }
}
