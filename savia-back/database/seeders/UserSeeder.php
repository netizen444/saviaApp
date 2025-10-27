<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Se obtiene los roles que existen, usando los nombres definidos en RoleSeeder (Canvas)
        $superAdminRole = Role::where('name', 'super_admin')->first();
        $adminRole      = Role::where('name', 'admin')->first();
        // Corregido: Ahora buscamos 'profesor' y 'estudiante'
        $profesorRole   = Role::where('name', 'profesor')->first();
        $estudianteRole = Role::where('name', 'estudiante')->first();

        // Verificar que todos los roles necesarios existan.
        // Si no se encuentran, la ejecución se detiene aquí.
        if (!$superAdminRole || !$adminRole || !$profesorRole || !$estudianteRole) {
            echo "Error: Uno o más roles no se encontraron. Asegúrate de que RoleSeeder se ejecute y contenga: 'super_admin', 'admin', 'profesor', y 'estudiante'.\n";
            return;
        }

        // 1. Usuario Super Admin
        $superAdmin = User::create([
            'name'      => 'Super',
            'last_name' => 'Admin',
            'email'     => 'super@gmail.com',
            'password'  => Hash::make('password'),
        ]);
        $superAdmin->roles()->attach($superAdminRole->id);

        // 2. Admins con Rol Doble: admin y profesor
        $admins = [
            ['name' => 'Dan',    'last_name' => 'Muñoz',      'email' => 'dan@gmail.com'],
            ['name' => 'Lina',   'last_name' => 'Bambague',   'email' => 'lina@gmail.com'],
            ['name' => 'Camilo', 'last_name' => 'Piñares',  'email' => 'camilo@gmail.com'],
        ];

        foreach ($admins as $admin) {
            $user = User::create([
                'name'      => $admin['name'],
                'last_name' => $admin['last_name'],
                'email'     => $admin['email'],
                'password'  => Hash::make('password'),
            ]);

            // Asignación de Roles Múltiples (Admin y Profesor)
            $user->roles()->attach($adminRole->id);
        }

        // 3. Estudiante específico
        $estudianteEspecifico = User::create([
            'name'      => 'Estudiante',
            'last_name' => 'Ejemplo',
            'email'     => 'estudiante@gmail.com',
            'password'  => Hash::make('password'),
        ]);
        $estudianteEspecifico->roles()->attach($estudianteRole->id);

        // 4. 10 Estudiantes generados con Faker
        User::factory()->count(10)->create()->each(function ($user) use ($estudianteRole) {
            $user->roles()->attach($estudianteRole->id);
        });
    }
}
