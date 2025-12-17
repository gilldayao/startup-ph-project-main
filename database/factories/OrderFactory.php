<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $itemId = $this->faker->randomElement(\App\Models\Item::pluck('id')->toArray());
        $item = \App\Models\Item::find($itemId);

        return [
            'transaction_id' => $this->faker->randomElement(\App\Models\Transaction::pluck('id')->toArray()),
            'item_id' => $itemId,
            'payment' => $item->price,
            'item_count' => $this->faker->numberBetween(1, 10),
        ];
    }
}
