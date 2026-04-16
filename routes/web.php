<?php

use App\Http\Controllers\PageController;
use App\Http\Controllers\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\CollectionController as AdminCollectionController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Admin\SlideController as AdminSlideController;
use App\Http\Middleware\AdminMiddleware;
use Illuminate\Support\Facades\Route;

// Frontend routes
Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/produits', [PageController::class, 'products'])->name('products.index');
Route::get('/produits/{slug}', [PageController::class, 'productShow'])->name('products.show');
Route::get('/paiement', [PageController::class, 'checkout'])->name('checkout');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/connexion', [PageController::class, 'login'])->name('login');
Route::get('/inscription', [PageController::class, 'register'])->name('register');
Route::get('/a-propos', [PageController::class, 'about'])->name('about');
Route::get('/recherche', [PageController::class, 'search'])->name('search');
Route::get('/favoris', [PageController::class, 'wishlist'])->name('wishlist');
Route::get('/cgv', [PageController::class, 'cgv'])->name('cgv');
Route::get('/politique-confidentialite', [PageController::class, 'privacy'])->name('privacy');
Route::get('/mentions-legales', [PageController::class, 'mentions'])->name('mentions');

// Admin auth routes
Route::get('/admin/login', [AdminAuthController::class, 'showLogin'])->name('admin.login');
Route::post('/admin/login', [AdminAuthController::class, 'login'])->name('admin.login.submit');
Route::post('/admin/logout', [AdminAuthController::class, 'logout'])->name('admin.logout');

// Admin panel routes (protected)
Route::prefix('admin')->name('admin.')->middleware(AdminMiddleware::class)->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/produits', [AdminProductController::class, 'index'])->name('products.index');
    Route::get('/produits/creer', [AdminProductController::class, 'create'])->name('products.create');
    Route::post('/produits', [AdminProductController::class, 'store'])->name('products.store');
    Route::get('/produits/{product}/modifier', [AdminProductController::class, 'edit'])->name('products.edit');
    Route::put('/produits/{product}', [AdminProductController::class, 'update'])->name('products.update');
    Route::delete('/produits/{product}', [AdminProductController::class, 'destroy'])->name('products.destroy');

    Route::get('/categories', [AdminCategoryController::class, 'index'])->name('categories.index');
    Route::get('/categories/creer', [AdminCategoryController::class, 'create'])->name('categories.create');
    Route::post('/categories', [AdminCategoryController::class, 'store'])->name('categories.store');
    Route::get('/categories/{category}/modifier', [AdminCategoryController::class, 'edit'])->name('categories.edit');
    Route::put('/categories/{category}', [AdminCategoryController::class, 'update'])->name('categories.update');
    Route::delete('/categories/{category}', [AdminCategoryController::class, 'destroy'])->name('categories.destroy');

    Route::get('/collections', [AdminCollectionController::class, 'index'])->name('collections.index');
    Route::get('/collections/creer', [AdminCollectionController::class, 'create'])->name('collections.create');
    Route::post('/collections', [AdminCollectionController::class, 'store'])->name('collections.store');
    Route::get('/collections/{collection}/modifier', [AdminCollectionController::class, 'edit'])->name('collections.edit');
    Route::put('/collections/{collection}', [AdminCollectionController::class, 'update'])->name('collections.update');
    Route::delete('/collections/{collection}', [AdminCollectionController::class, 'destroy'])->name('collections.destroy');

    Route::get('/commandes', [AdminOrderController::class, 'index'])->name('orders.index');
    Route::get('/commandes/{order}', [AdminOrderController::class, 'show'])->name('orders.show');
    Route::put('/commandes/{order}/statut', [AdminOrderController::class, 'updateStatus'])->name('orders.updateStatus');

    Route::get('/slides', [AdminSlideController::class, 'index'])->name('slides.index');
    Route::get('/slides/creer', [AdminSlideController::class, 'create'])->name('slides.create');
    Route::post('/slides', [AdminSlideController::class, 'store'])->name('slides.store');
    Route::get('/slides/{slide}/modifier', [AdminSlideController::class, 'edit'])->name('slides.edit');
    Route::put('/slides/{slide}', [AdminSlideController::class, 'update'])->name('slides.update');
    Route::delete('/slides/{slide}', [AdminSlideController::class, 'destroy'])->name('slides.destroy');

    Route::get('/parametres', [AdminSettingController::class, 'index'])->name('settings.index');
    Route::put('/parametres', [AdminSettingController::class, 'update'])->name('settings.update');
});
