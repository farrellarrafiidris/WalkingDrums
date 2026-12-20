<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@walkingdrums.id'],
            [
                'name' => 'Super Admin',
                'password' => 'password',
                'role' => 'super_admin',
                'branch_id' => null,
            ],
        );

        $patiunus = Branch::where('slug', 'patiunus')->first();

        if ($patiunus) {
            User::updateOrCreate(
                ['email' => 'patiunus@walkingdrums.id'],
                [
                    'name' => 'Admin Patiunus',
                    'password' => 'password',
                    'role' => 'branch_admin',
                    'branch_id' => $patiunus->id,
                ],
            );
        }
    }
}
