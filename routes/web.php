<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ProductController;

Route::inertia('/', 'welcome')->name('home');
Route::get('/sic', function () {
    return 'ieu kelas c';
});

Route::get('/Nama', [TestController::class, 'Nama']);
Route::get('/sapa/{nama}', [TestController::class, 'sapa']);
Route::resource('users', UserController::class);
Route::resource('products', ProductController::class);

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
