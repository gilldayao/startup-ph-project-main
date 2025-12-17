<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $numberOfTransactions = 500;

        // Generate transactions using the factory and times method
        \App\Models\Transaction::factory()->times($numberOfTransactions)->create()->each(function ($transaction) {
            // Get all users
            $users = User::all();

            // Select a random number of random user IDs to attach
            $numberOfUsersToAttach = rand(1, 5); // Adjust the range as needed
            $randomUserIds = $users->random($numberOfUsersToAttach)->pluck('id');

            // Attach the random user IDs to the transaction
            $transaction->users()->sync($randomUserIds);
        });
    }
}
