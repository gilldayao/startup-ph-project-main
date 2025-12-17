<?php

namespace Database\Seeders;

use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $transactionIds = \App\Models\Transaction::pluck('id')->toArray();
        $items = \App\Models\Item::all();
        foreach ($transactionIds as $transactionId) {
            $orderCount = $faker->randomElement([1, 2]);
            $transactionTotal = 0;
            for ($i = 0; $i < $orderCount; $i++) {
                $itemCount = $faker->numberBetween(1, 3);
                $randomItem = $faker->randomElement($items);
                $transactionTotal += $randomItem->price * $itemCount;

                \App\Models\Order::factory()->create([
                    'transaction_id' => $transactionId,
                    'item_id' => $randomItem->id,
                    'payment' => $randomItem->price,
                    'item_count' => $itemCount,
                ]);
            }
            $transaction = \App\Models\Transaction::find($transactionId);
            $transaction->total = $transactionTotal - $transaction->discount;
            $transaction->save();

        }
    }
}
