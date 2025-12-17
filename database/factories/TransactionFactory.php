<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Transaction>
 */
class TransactionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Generate a date between 2 months ago and now
        $startDate = \Carbon\Carbon::now()->subMonth(2);
        $endDate = \Carbon\Carbon::now()->addWeeks(2);
        $randomDate = $this->faker->dateTimeBetween($startDate, $endDate);
        $modeOfPaymentIds = $this->faker->randomElement(\App\Models\ModeOfPayment::pluck('id')->toArray());
        $refNumber = null;
        if ($modeOfPaymentIds !== 1) {
            $refNumber = $this->faker->regexify('[A-Za-z0-9]{10}');
        }

        // Generate a time between 6am and 6pm
        $startTime = \Carbon\Carbon::createFromTime(6, 0, 0);
        $endTime = \Carbon\Carbon::createFromTime(18, 0, 0);
        $randomTime = $this->faker->dateTimeBetween($startTime, $endTime);

        // Combine date and time
        $randomDateTime = $randomDate->format('Y-m-d').' '.$randomTime->format('H:i:s');

        return [
            // 'user_id' => $this->faker->randomElement(\App\Models\User::pluck('id')->toArray()),
            'client_id' => $this->faker->randomElement(\App\Models\Client::pluck('id')->toArray()),
            'mode_of_payment_id' => $modeOfPaymentIds,
            'status' => $this->faker->randomElement(['pending', 'paid']),
            'notes' => $this->faker->text,
            'discount' => $this->faker->randomFloat(2, 0, 100),
            'total' => 0,
            'date_time' => $randomDateTime,
            'ref_number' => $refNumber,
            'created_at' => $randomDateTime,
            'updated_at' => $randomDateTime,
        ];
    }
}
