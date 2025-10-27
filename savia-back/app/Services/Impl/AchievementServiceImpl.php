<?php

namespace App\Services\Impl;

use App\Models\Achievement;
use App\Services\AchievementService;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Collection;
use Exception;

class AchievementServiceImpl implements AchievementService
{
    public function getAll(): Collection
    {
        return Achievement::all();
    }

    public function store(array $data): Achievement
    {
        return DB::transaction(function () use ($data) {
            return Achievement::create($data);
        });
    }

    public function update(Achievement $achievement, array $data): Achievement
    {
        return DB::transaction(function () use ($achievement, $data) {
            $achievement->update($data);
            return $achievement;
        });
    }

    public function delete(Achievement $achievement): bool
    {
        return DB::transaction(function () use ($achievement) {
            return $achievement->delete();
        });
    }
}

