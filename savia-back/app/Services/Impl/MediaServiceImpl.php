<?php

namespace App\Services\Impl;

use App\Models\Media;
use App\Services\MediaService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;

class MediaServiceImpl implements MediaService 
{
   protected Media $model;

    public function __construct(Media $model)
    {
        $this->model = $model;
    }

    public function getAll(): LengthAwarePaginator|Collection
    {
        try {
            if (
                method_exists($this->model, 'scopeIncluded') &&
                method_exists($this->model, 'scopeFilter') &&
                method_exists($this->model, 'scopeSort') &&
                method_exists($this->model, 'scopeGetOrPaginate')
            ) {
                return $this->model::query()
                    ->included()
                    ->filter()
                    ->sort()
                    ->getOrPaginate();
            }
            return $this->model::all();
        } catch (\Throwable $e) {
            Log::error("Error en getAll de " . get_class($this->model) . ": {$e->getMessage()}");
            throw new \Exception("No se pudieron obtener los recursos.");
        }
    }

    public function store(array $data): Model
    {
        try {
            $model = $this->model::create($data);
            return $model;
        } catch (\Throwable $th) {
            // Lanza la excepción original para facilitar el debug
            throw $th;
        }
    }

    public function update(Model $model, array $data): Model
    {
        try {
            $model->update($data);
            return $model;
        } catch (\Throwable $e) {
            Log::error("Error en update de " . get_class($this->model) . ": {$e->getMessage()}");
            throw new \Exception("No se pudo actualizar el recurso.");
        }
    }

    public function delete(Model $model): ?bool
    {
        try {
            return $model->delete();
        } catch (\Throwable $e) {
            Log::error("Error en delete de " . get_class($this->model) . ": {$e->getMessage()}");
            throw new \Exception("No se pudo eliminar el recurso.");
        }
    }

    public function getByIdWithRelations(Model $model): Model
    {
        try {
            if (method_exists($model, 'getAllowIncluded')) {
                $relations = array_filter(
                    explode(',', request('included', '')),
                    fn ($r) => in_array($r, $model->getAllowIncluded())
                );
                return $model->load($relations);
            }
            return $model;
        } catch (\Throwable $e) {
            Log::error("Error en getByIdWithRelations de " . get_class($this->model) . ": {$e->getMessage()}");
            throw new \Exception("No se pudo cargar el recurso con relaciones.");
        }
    }
}