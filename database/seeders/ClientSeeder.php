<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Client::factory()->createMany([
            [
                'first_name' => 'Manuel',
                'last_name' => 'Chua',
            ],
            [
                'first_name' => 'Shirley',
                'last_name' => 'Lim',
            ],
            [
                'first_name' => 'Ben',
                'last_name' => 'Lim',
            ],
            [
                'first_name' => 'Grace',
                'last_name' => 'Chan',
            ],
            [
                'first_name' => 'Judith',
                'last_name' => 'Peña',
            ],
            [
                'first_name' => 'Amy',
                'last_name' => 'Sim',
            ],
            [
                'first_name' => 'Cecilia',
                'last_name' => 'Velez',
            ],
            [
                'first_name' => 'Patrick',
                'last_name' => 'Tiope',
            ],
            [
                'first_name' => 'Charles',
                'last_name' => 'Policarpio',
            ],
            [
                'first_name' => 'Daniel',
                'last_name' => 'Vicaldo',
            ],
            [
                'first_name' => 'Princess',
                'last_name' => 'Tan',
            ],
            [
                'first_name' => 'Betsy',
                'last_name' => 'Gan',
            ],
            [
                'first_name' => 'Leo',
                'last_name' => 'Go',
            ],
            [
                'first_name' => 'Yuowne',
                'last_name' => 'Golak',
            ],
            [
                'first_name' => 'Nenet',
                'last_name' => 'Lim',
            ],
            [
                'first_name' => 'Sysan',
                'last_name' => 'Gohu',
            ],
            [
                'first_name' => 'Iluminada',
                'last_name' => 'Tuble',
            ],
            [
                'first_name' => 'Rosita',
                'last_name' => 'Velez',
            ],
            [
                'first_name' => 'Rita',
                'last_name' => 'Ng',
            ],
            [
                'first_name' => 'Andrea',
                'last_name' => 'Dayo',
            ],
            [
                'first_name' => 'Charmaine',
                'last_name' => 'Dayo',
            ],
            [
                'first_name' => 'Glenn',
                'last_name' => 'Ricafrente',
            ],
            [
                'first_name' => 'Agnes',
                'last_name' => 'Ricafrente',
            ],
            [
                'first_name' => 'Ruby',
                'last_name' => 'Chico',
            ],
            [
                'first_name' => 'Jhie',
                'last_name' => 'Ramirez',
            ],
            [
                'first_name' => 'Mariolina',
                'last_name' => 'Medrano',
            ],
        ]);

        \App\Models\Client::factory(5)->create(function () {
            return [
                'deleted_at' => now(),
                'archived_reason' => fake()->sentence(),
            ];
        });
    }
}
