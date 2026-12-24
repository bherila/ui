<?php

namespace BWH\Ui;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

final class UiServiceProvider extends ServiceProvider
{
    /** The components are <x-ui::sidebar>, <x-ui::page-header> and so on. */
    public function boot(): void
    {
        Blade::anonymousComponentPath(__DIR__.'/../resources/views/components', 'ui');
        $this->loadTranslationsFrom(__DIR__.'/../resources/lang', 'ui');
    }
}
