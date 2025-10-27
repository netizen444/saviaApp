<?php

namespace App\Services\Impl;

use App\Models\Profile;
use App\Services\ProfileService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Throwable;

class ProfileServiceImpl implements ProfileService
{
    protected Profile $model;

    // Inyectamos el modelo directamente en el constructor
    public function __construct(Profile $model)
    {
        $this->model = $model;
    }

    public function getAll(): LengthAwarePaginator|Collection
    {
        // La lógica de getAll copiada y adaptada
        try {
            if (
                method_exists($this->model, 'scopeIncluded') &&
                method_exists($this->model, 'scopeFilter') &&
                method_exists($this->model, 'scopeSort') &&
                method_exists($this->model, 'scopeGetOrPaginate')
            ) {
                return Profile::query() // Usamos Profile::query() en lugar de $this->model::query()
                    ->included()
                    ->filter()
                    ->sort()
                    ->getOrPaginate();
            }
            return Profile::all(); // Usamos Profile::all()
        } catch (Throwable $e) {
            Log::error("Error en getAll de " . Profile::class . ": {$e->getMessage()}");
            throw new \Exception("No se pudieron obtener los perfiles.");
        }
    }

    public function store(array $data): Model
    {
        try {
            // La lógica de store copiada y adaptada
            return Profile::create($data); // Usamos Profile::create()
        } catch (Throwable $th) {
            // Se mantiene la lógica de lanzar la excepción original para debug
            throw $th;
        }
    }

    public function update(Model $model, array $data): Model
    {
        // La lógica de update copiada
        try {
            $model->update($data);
            return $model;
        } catch (Throwable $e) {
            Log::error("Error en update de " . Profile::class . ": {$e->getMessage()}");
            throw new \Exception("No se pudo actualizar el perfil.");
        }
    }

    public function delete(Model $model): ?bool
    {
        // La lógica de delete copiada
        try {
            return $model->delete();
        } catch (Throwable $e) {
            Log::error("Error en delete de " . Profile::class . ": {$e->getMessage()}");
            throw new \Exception("No se pudo eliminar el perfil.");
        }
    }

    public function getByIdWithRelations(Model $model): Model
    {
        // La lógica de getByIdWithRelations copiada
        try {
            if (method_exists($model, 'getAllowIncluded')) {
                $relations = array_filter(
                    explode(',', request('included', '')),
                    fn ($r) => in_array($r, $model->getAllowIncluded())
                );
                return $model->load($relations);
            }
            return $model;
        } catch (Throwable $e) {
            Log::error("Error en getByIdWithRelations de " . Profile::class . ": {$e->getMessage()}");
            throw new \Exception("No se pudo cargar el perfil con relaciones.");
        }
    }
}
