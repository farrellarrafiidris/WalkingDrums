<?php

use App\Http\Controllers\Admin\BranchController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MenuCategoryController;
use App\Http\Controllers\Admin\MenuController as AdminMenuController;
use App\Http\Controllers\Admin\PromoController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Public\ClickLogController;
use App\Http\Controllers\Public\EventController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\LocationController;
use App\Http\Controllers\Public\MenuController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/locations', [LocationController::class, 'index'])->name('locations.index');
Route::get('/locations/{slug}', [LocationController::class, 'show'])->name('locations.show');
Route::get('/menu', [MenuController::class, 'index'])->name('menu.index');
Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/contact', [HomeController::class, 'contact'])->name('contact');
Route::post('/track-click', [ClickLogController::class, 'store'])->name('track-click');

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/
Route::middleware('guest')->group(function () {
    Route::get('/admin/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/admin/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

/*
|--------------------------------------------------------------------------
| Admin Routes (Super Admin & Branch Admin)
|--------------------------------------------------------------------------
*/
Route::middleware('auth')
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::patch('/menus/{branchMenu}/toggle', [AdminMenuController::class, 'toggleAvailability'])
            ->name('menus.toggle');

        Route::resource('menus', AdminMenuController::class)->except(['show']);
        Route::resource('promos', PromoController::class)->except(['show']);

        // Super Admin Only
        Route::middleware('role:super_admin')->group(function () {
            Route::resource('branches', BranchController::class)->except(['show']);
            Route::resource('categories', MenuCategoryController::class)->except(['show', 'create', 'edit']);
            Route::resource('users', UserController::class)->except(['show', 'create', 'edit']);
            Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
            Route::put('/settings', [SettingController::class, 'update'])->name('settings.update');
        });
    });
