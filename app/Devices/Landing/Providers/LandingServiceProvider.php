<?php

namespace App\Devices\Landing\Providers;

use Illuminate\Support\Facades\Lang;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;
use Illuminate\Translation\TranslationServiceProvider;

class LandingServiceProvider extends ServiceProvider
{
    /**
     * @return void
     *
     * @throws \Illuminate\Contracts\Container\BindingResolutionException
     */
    public function boot()
    {
        $this->loadMigrationsFrom([
            realpath(__DIR__.'/../database/migrations'),
        ]);
    }

    /**
     * Register the Landing service provider.
     *
     * @return void
     */
    public function register()
    {
        $this->app->register(RouteServiceProvider::class);

        $this->registerResources();
    }

    /**
     * Register the Landing service resource namespaces.
     *
     * @return void
     */
    protected function registerResources()
    {
        // Translation must be registered ahead of adding lang namespaces
        $this->app->register(TranslationServiceProvider::class);

        Lang::addNamespace('landing', resource_path().'/devices/landing/lang');

        View::addNamespace('landing', base_path('resources/views/vendor/landing'));
        View::addNamespace('landing', resource_path().'/devices/landing/views');
    }
}
