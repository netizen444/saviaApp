<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Roles administrativos
        Role::create(['name' => 'super_admin', 'display_name' => 'Super Administrador']);
        // Usamos 'admin' para simplificar la búsqueda en otros seeders/código
        Role::create(['name' => 'admin', 'display_name' => 'Administrador']);

        // Roles transaccionales
        Role::create(['name' => 'profesor', 'display_name' => 'Profesor']);
        Role::create(['name' => 'estudiante', 'display_name' => 'Estudiante']);
    }
}
