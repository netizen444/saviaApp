<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface UserService
{
    public function getAll(): LengthAwarePaginator|Collection;

    public function getByIdWithRelations(User $user): User;

    public function store(array $data): User;

    public function update(User $user, array $data): User;

    public function delete(User $user): ?bool;
}
