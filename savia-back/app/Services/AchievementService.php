<?php

namespace App\Services;

use App\Models\Achievement;
use Illuminate\Database\Eloquent\Collection;

interface AchievementService
{
    public function getAll(): Collection;
    public function store(array $data): Achievement;
    public function update(Achievement $achievement, array $data): Achievement;
    public function delete(Achievement $achievement): bool;
}
