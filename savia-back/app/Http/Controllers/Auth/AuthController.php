<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:api', ['except' => ['login']]);
    }

    /**
     * Get a JWT via given credentials and validate the requested role.
     *
     * @return JsonResponse
     */
    public function login(): JsonResponse
    {
        // Obtener credenciales (email, password) y el rol solicitado (role_name)
        $credentials = request(['email', 'password']);
        $requestedRoleName = request('role_name');

        if (!$token = Auth::guard('api')->attempt($credentials)) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $user = Auth::guard('api')->user()->load(['roles', 'profile']);

        // 1. Verificar si el usuario tiene el rol solicitado
        $selectedRole = $user->roles->where('name', $requestedRoleName)->first();

        if (!$selectedRole) {
            // Si no tiene el rol, invalida el token y devuelve un 403
            Auth::guard('api')->logout();
            return response()->json([
                'error' => 'Forbidden',
                'message' => "No tienes el rol de {$requestedRoleName} asignado."
            ], 403);
        }

        // 2. Si es válido, responder con el token y el rol seleccionado
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => Auth::guard('api')->factory()->getTTL() * 60,
            'user' => $user,
            'selected_role' => $selectedRole, // El frontend debe usar esto para definir la interfaz
        ]);
    }

    /**
     * Log the user out (Invalidate the token).
     *
     * @return JsonResponse
     */
    public function logout(): JsonResponse
    {
        Auth::guard('api')->logout();

        return response()->json(['message' => 'Successfully logged out']);
    }

    /**
     * Refresh a token.
     *
     * @return JsonResponse
     */
    public function refresh(): JsonResponse
    {
        return $this->respondWithToken(Auth::guard('api')->refresh());
    }

    /**
     * Get the authenticated User.
     *
     * @return JsonResponse
     */
    public function me(): JsonResponse
    {
        // Cargar la relación de roles
        $user = Auth::guard('api')->user()->load('profile', 'roles');

        // Retornar la respuesta con los roles
        return response()->json($user);
    }

    /**
     * Get the token array structure.
     *
     * @param  string $token
     *
     * @return JsonResponse
     */
    protected function respondWithToken(string $token): JsonResponse
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => Auth::guard('api')->factory()->getTTL() * 60,
            'user' => Auth::guard('api')->user()
        ]);
    }
}
