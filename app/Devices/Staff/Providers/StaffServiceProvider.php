<?php

namespace App\Devices\Staff\Providers;

use Illuminate\Support\Facades\Lang;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;
use Illuminate\Translation\TranslationServiceProvider;

class StaffServiceProvider extends ServiceProvider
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
     * Register the Staff service provider.
     *
     * @return void
     */
    public function register()
    {
        $this->app->register(RouteServiceProvider::class);

        $this->registerResources();
    }

    /**
     * Register the Staff service resource namespaces.
     *
     * @return void
     */
    protected function registerResources()
    {
        // Translation must be registered ahead of adding lang namespaces
        $this->app->register(TranslationServiceProvider::class);

        Lang::addNamespace('staff', resource_path().'/devices/staff/lang');

        View::addNamespace('staff', base_path('resources/views/vendor/staff'));
        View::addNamespace('staff', resource_path().'/devices/staff/views');
    }
}
