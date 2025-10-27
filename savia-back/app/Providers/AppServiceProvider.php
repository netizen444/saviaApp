<?php

namespace App\Providers;

use App\Services\Impl\RoleServiceImpl;
use App\Services\Impl\UserServiceImpl;
use App\Services\RoleService;
use App\Services\UserService;
use App\Services\AchievementService;
use App\Services\Impl\AchievementServiceImpl;
use App\Services\Impl\MediaServiceImpl;
use App\Services\Impl\ProfileServiceImpl;
use App\Services\MediaService;
use App\Services\ProfileService;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(RoleService::class, RoleServiceImpl::class);
        $this->app->bind(UserService::class, UserServiceImpl::class);
        $this->app->bind(AchievementService::class, AchievementServiceImpl::class);
        $this->app->bind(MediaService::class, MediaServiceImpl::class);
        $this->app->bind(ProfileService::class, ProfileServiceImpl::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
