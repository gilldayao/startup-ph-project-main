<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Pulse;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->register('App\Providers\FakerServiceProvider');
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Pulse::user(fn ($user) => [
            'name' => $user->full_name_with_initial,
            'extra' => $user->email,
            'avatar' => $user->image,
        ]);
    }
}
