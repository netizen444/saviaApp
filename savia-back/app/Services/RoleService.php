<?php

namespace App\Services;

use App\Models\Role;
use Illuminate\Database\Eloquent\Collection;

interface RoleService
{
     public function getAll(): Collection;

     public function store(array $data): Role;

     public function getByIdWithRelations(Role $role): Role;

     public function update(Role $role, array $data): Role;

     public function delete(Role $role): bool;
}
