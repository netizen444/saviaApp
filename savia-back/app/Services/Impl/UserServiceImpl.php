<?php

namespace App\Services\Impl;

use App\Services\UserService;
use App\Models\User;

use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;

class UserServiceImpl implements UserService
{
    public function getAll(): LengthAwarePaginator|Collection
    {
        try {
            return User::get();
        } catch (\Throwable $e) {
            Log::error("Error en getAll de User: {$e->getMessage()}");
            throw new \Exception("No se pudieron obtener los usuarios.");
        }
    }

    public function getByIdWithRelations(User $user): User
    {
        try {
            $relations = array_filter(
                explode(',', request('included', '')),
                fn($r) => in_array($r, $user->getAllowIncluded())
            );
            return $user->load($relations);
        } catch (\Throwable $e) {
            Log::error("Error en getByIdWithRelations de User: {$e->getMessage()}");
            throw new \Exception("No se pudo cargar el usuario con relaciones.");
        }
    }

    public function store(array $data): User
    {
        try {
            $roles = $data['roles'] ?? [];
            unset($data['roles']);

            $user = User::create($data);

            if (!empty($roles)) {
                $user->roles()->sync($roles);
            }

            return $user;
        } catch (\Throwable $e) {
            Log::error("Error en store de User: {$e->getMessage()}");
            throw new \Exception("No se pudo crear el usuario.");
        }
    }

    public function update(User $user, array $data): User
    {
        try {
            $roles = $data['roles'] ?? [];
            unset($data['roles']);

            $user->update($data);

            if (!empty($roles)) {
                $user->roles()->sync($roles);
            }

            return $user;
        } catch (\Throwable $e) {
            Log::error("Error en update de User: {$e->getMessage()}");
            throw new \Exception("No se pudo actualizar el usuario.");
        }
    }

    public function delete(User $user): ?bool
    {
        try {
            return $user->delete();
        } catch (\Throwable $e) {
            Log::error("Error en delete de User: {$e->getMessage()}");
            throw new \Exception("No se pudo eliminar el usuario.");
        }
    }
}
