<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\File;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Wipe the storage public folder
        $this->wipeStorageDirectory(storage_path('app/public/avatars'));
        $this->wipeStorageDirectory(storage_path('app/public/items'));
        $this->wipeStorageDirectory(storage_path('app/public/modes_of_payment'));

        if (App::environment('local')) {
            $this->call([
                UserSeeder::class,
                ClientSeeder::class,
                ModeOfPaymentSeeder::class,
                CategorySeeder::class,
                ItemSeeder::class,
                TransactionSeeder::class,
                OrderSeeder::class,
            ]);
        } else {
            $this->call([
                UserSeeder::class,
                ModeOfPaymentSeeder::class,
                CategorySeeder::class,
                ItemSeeder::class,
            ]);
        }
    }

    /**
     * Wipe the storage directory.
     *
     * @return void
     */
    protected function wipeStorageDirectory(string $directory)
    {
        if (File::exists($directory)) {
            File::cleanDirectory($directory);
        }
    }

    /**
     * Create storage directories if they don't exist.
     *
     * @return void
     */
    protected function createStorageDirectories(array $directories)
    {
        foreach ($directories as $directory) {
            if (! File::exists($directory)) {
                File::makeDirectory($directory, 0755, true, true);
            }
        }
    }
}
