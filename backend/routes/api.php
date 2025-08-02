<?php

use App\Http\Controllers\Api\ActivityController;
use App\Http\Controllers\Api\Auth\EmailVerificationController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TourController;
use App\Http\Controllers\Api\TourPackageController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\PopularDestinationController;
use App\Http\Controllers\Api\ReviewController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/home-data', [HomeController::class, 'index']);

Route::get('/popular-destinations', [PopularDestinationController::class, 'index']);

Route::get('/tour-packages', [TourPackageController::class, 'index']);
Route::get('/tour-packages/{slug}', [TourPackageController::class, 'show']);

Route::prefix('tours')->group(function () {
    Route::get('/{slug}', [TourController::class, 'show']);
});

Route::prefix('activities')->group(function () {
    Route::get('/', [ActivityController::class, 'index']);
    Route::get('/{slug}', [ActivityController::class, 'show']);
});

Route::middleware(['auth:sanctum', 'verified'])->group(function () {
    Route::post('/tours/{tourId}/reviews', [ReviewController::class, 'storeTourReview']);
    Route::post('/activities/{activityId}/reviews', [ReviewController::class, 'storeActivityReview']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', [AuthController::class, 'user']);

    Route::post('/email/verification-notification', [EmailVerificationController::class, 'sendVerificationEmail'])
        ->middleware('throttle:6,1')
        ->name('verification.send');
});
Route::get('/email/verify/{id}/{hash}', [EmailVerificationController::class, 'verify'])
    ->middleware(['auth:sanctum', 'signed'])
    ->name('verification.verify');
