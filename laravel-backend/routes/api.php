<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\TicketController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| WebzoneBD IT Solution - REST API Routes (/api/v1)
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // Health check
    Route::get('/health', fn () => response()->json([
        'status' => 'ok',
        'service' => 'WebzoneBD IT Solution API',
    ]));

    // Authentication (public)
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register']);
        Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');
    });

    // Public catalog endpoints
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{slugOrId}', [ProductController::class, 'show']);

    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/{slugOrId}', [ServiceController::class, 'show']);

    // Guest order tracking (requires matching tracking_id + email)
    Route::post('/orders/track', [OrderController::class, 'track'])->middleware('throttle:20,1');

    // Authenticated routes (Laravel Sanctum Bearer token)
    Route::middleware('auth:sanctum')->group(function () {
        Route::prefix('auth')->group(function () {
            Route::get('/me', [AuthController::class, 'me']);
            Route::post('/logout', [AuthController::class, 'logout']);
        });

        // Orders (user-scoped or staff)
        Route::get('/orders', [OrderController::class, 'index']);
        Route::post('/orders', [OrderController::class, 'store']);
        Route::get('/orders/{order}', [OrderController::class, 'show']);

        // Support tickets (user-scoped or staff)
        Route::get('/tickets', [TicketController::class, 'index']);
        Route::post('/tickets', [TicketController::class, 'store']);
        Route::get('/tickets/{ticket}', [TicketController::class, 'show']);
        Route::post('/tickets/{ticket}/replies', [TicketController::class, 'reply']);

        // Admin & Staff management endpoints
        Route::middleware('role:super_admin,admin,content_manager,editor,order_manager,support_staff,staff')->group(function () {
            Route::post('/products', [ProductController::class, 'store']);
            Route::put('/products/{product}', [ProductController::class, 'update']);
            Route::delete('/products/{product}', [ProductController::class, 'destroy']);

            Route::post('/services', [ServiceController::class, 'store']);
            Route::put('/services/{service}', [ServiceController::class, 'update']);
            Route::delete('/services/{service}', [ServiceController::class, 'destroy']);

            Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus']);
            Route::delete('/orders/{order}', [OrderController::class, 'destroy']);

            Route::patch('/tickets/{ticket}/status', [TicketController::class, 'updateStatus']);
        });
    });
});
