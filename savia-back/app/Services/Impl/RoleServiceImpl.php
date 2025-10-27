<?php

namespace App\Services\Impl;

use App\Models\Role;
use App\Services\RoleService;
use Exception;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class RoleServiceImpl implements RoleService
{
    /**
     * Obtener todos los roles.
     */
    public function getAll(): Collection
    {
        try {
            return Role::all();
        } catch (\Throwable $e) {
            Log::error("Error al obtener roles: {$e->getMessage()}", [
                'exception' => $e,
            ]);
            throw new Exception("No se pudieron obtener los roles.");
        }
    }

    /**
     * Crear un nuevo rol.
     */
    public function store(array $data): Role
    {
        DB::beginTransaction();

        try {
            $role = Role::create($data);

            DB::commit();
            return $role;
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::error("Error al crear un rol: {$e->getMessage()}", [
                'data' => $data,
                'exception' => $e,
            ]);

            throw new Exception("No se pudo crear el rol. Detalles: {$e->getMessage()}");
        }
    }

    /**
     * Obtener un rol junto con sus relaciones (si aplica).
     */
    public function getByIdWithRelations(Role $role): Role
    {
        try {
            // Si el modelo Role tiene relaciones, puedes listarlas aquí:
            // return $role->load(['permissions', 'users']);
            return $role;
        } catch (\Throwable $e) {
            Log::error("Error al obtener rol con relaciones: {$e->getMessage()}", [
                'role_id' => $role->id,
                'exception' => $e,
            ]);

            throw new Exception("No se pudo obtener el rol solicitado.");
        }
    }

    /**
     * Actualizar un rol.
     */
    public function update(Role $role, array $data): Role
    {
        DB::beginTransaction();

        try {
            $role->update($data);

            DB::commit();
            return $role;
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::error("Error al actualizar rol: {$e->getMessage()}", [
                'role_id' => $role->id,
                'data' => $data,
                'exception' => $e,
            ]);

            throw new Exception("No se pudo actualizar el rol.");
        }
    }

    /**
     * Eliminar un rol.
     */
    public function delete(Role $role): bool
    {
        DB::beginTransaction();

        try {
            $deleted = $role->delete();

            DB::commit();
            return $deleted;
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::error("Error al eliminar rol: {$e->getMessage()}", [
                'role_id' => $role->id,
                'exception' => $e,
            ]);

            throw new Exception("No se pudo eliminar el rol.");
        }
    }
}
