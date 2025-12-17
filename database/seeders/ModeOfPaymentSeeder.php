<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\App;

class ModeOfPaymentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        if (App::environment('local')) {
            \App\Models\ModeOfPayment::factory()->createMany([
                ['name' => 'Cash'],
                ['name' => 'GCash'],
                ['name' => 'PayMaya'],
                ['name' => 'GrabPay'],
                ['name' => 'Bank Transfer'],
            ]);

            \App\Models\ModeOfPayment::factory(5)->create(function () {
                return [
                    'deleted_at' => now(),
                    'archived_reason' => fake()->sentence(),
                ];
            });
        } else {
            \App\Models\ModeOfPayment::factory()->createMany([
                ['name' => 'Cash'],
            ]);
        }
    }
}
