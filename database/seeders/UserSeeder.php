<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\User::factory()->createMany([
            // Developer Accounts for Testing
            [
                'first_name' => 'Staff',
                'middle_name' => 'Sample',
                'last_name' => 'Account',
                'role' => 'staff',
                'email' => 'staff@gmail.com',
                'password' => Hash::make('password'),
            ],
            [
                'first_name' => 'Admin',
                'middle_name' => 'Sample',
                'last_name' => 'Account',
                'role' => 'manager',
                'email' => 'admin@gmail.com',
                'password' => Hash::make('password'),
            ],

            //Initial Seed
            [
                'first_name' => 'Marita',
                'middle_name' => '',
                'last_name' => 'Estabalaya',
                'role' => 'manager',
            ],
            [
                'first_name' => 'Aida',
                'middle_name' => '',
                'last_name' => 'De Guzman',
                'role' => 'manager',
            ],
            [
                'first_name' => 'Maria Victoria',
                'middle_name' => '',
                'last_name' => 'Chua',
                'role' => 'staff',
            ],
            [
                'first_name' => 'Noel',
                'middle_name' => '',
                'last_name' => 'Rizabal',
                'role' => 'staff',
            ],
            [
                'first_name' => 'Christopher',
                'middle_name' => '',
                'last_name' => 'Mirasol',
                'role' => 'staff',
            ],
            [
                'first_name' => 'Bernadeth',
                'middle_name' => '',
                'last_name' => 'Naval',
                'role' => 'staff',
            ],
            [
                'first_name' => 'Arlyn',
                'middle_name' => '',
                'last_name' => 'Omagap',
                'role' => 'staff',
            ],
            [
                'first_name' => 'Kenneth Tran',
                'middle_name' => '',
                'last_name' => 'Feliciano',
                'role' => 'manager',
            ],
        ]);
        if (App::environment('local')) {
            \App\Models\User::factory(10)->create(function () {
                return [
                    'deleted_at' => now(),
                    'archived_reason' => fake()->sentence(),
                ];
            });
        }
    }
}
