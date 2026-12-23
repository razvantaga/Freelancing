<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\TeamController;

// store routes

// auth
Route::inertia('/login', 'store/Login')->name('login');
Route::inertia('/register', 'store/Register')->name('register');
Route::inertia('/account', 'store/MyAccount')->name('account');

// shopping
Route::inertia('/shop', 'store/Category')->name('shop');
Route::inertia('/cart', 'store/ShoppingCart')->name('cart');
Route::inertia('/wishlist', 'store/WishList')->name('wishlist');
Route::inertia('/checkout', 'store/Checkout')->name('checkout');
Route::inertia('/checkout/success', 'store/OrderConfirmation')->name('checkout.success');

// products
Route::get('/category/{slug}', function (string $slug) {
    return Inertia::render('store/Category', ['categorySlug' => $slug]);
})->name('category');

Route::get('/category/{categorySlug}/product/{productSlug}', function (string $categorySlug, string $productSlug) {
    return Inertia::render('store/Product', [
        'categorySlug' => $categorySlug,
        'slug' => $productSlug,
    ]);
})->name('product.details');

Route::get('/search', function () {
    return Inertia::render('store/Category', [
        'searchQuery' => request()->query('q', ''),
    ]);
})->name('search');

// blogs
Route::inertia('/blogs', 'store/BlogsList')->name('blogs');
Route::get('/blogs/{slug}', function (string $slug) {
    return Inertia::render('store/BlogPost', ['slug' => $slug]);
})->name('blog.details');

// legacy navigation paths
Route::redirect('/products', '/shop');
Route::redirect('/collections', '/shop');
Route::get('/collections/{slug}', function (string $slug) {
    return redirect()->route('category', ['slug' => $slug]);
});
Route::redirect('/blog', '/blogs');
Route::redirect('/privacy', '/privacy-policy');
Route::redirect('/shipping-returns', '/faq');
Route::redirect('/account/orders', '/account');
Route::redirect('/forgot-password', '/contact');

// others
Route::inertia('/', 'store/Homepage')->name('home');
Route::inertia('/about', 'store/Aboutpage')->name('about');
Route::inertia('/contact', 'store/Contact')->name('contact');
Route::inertia('/faq', 'store/FAQ')->name('faq');

// legal
Route::inertia('/privacy-policy', 'store/Privacy')->name('privacy.policy');
Route::inertia('/terms', 'store/Terms')->name('terms');

Route::fallback(function () {
    return Inertia::render('store/ErrorPage', [
        'status' => 404,
        'message' => 'Page not found',
    ])->toResponse(request())->setStatusCode(404);
});



// admin routes
Route::prefix('admin')->name('admin.')->group(function () {
    Route::inertia('/login', 'admin/AdminLogin')->name('login');

    Route::inertia('/', 'admin/AdminDashboard')->name('dashboard');
    Route::inertia('/dashboard', 'admin/AdminDashboard')->name('dashboard.alias');
    Route::inertia('/analytics', 'admin/AdminAnalytics')->name('analytics');
    Route::inertia('/reports', 'admin/AdminReports')->name('reports');

    Route::inertia('/orders', 'admin/AdminOrders')->name('orders');
    Route::get('/orders/{order}', function (string $order) {
        return Inertia::render('admin/AdminOrderDetail', ['order' => $order]);
    })->name('orders.detail');
    Route::inertia('/order-detail', 'admin/AdminOrderDetail')->name('orders.detail.alias');

    Route::inertia('/personalizations', 'admin/AdminPersonalizations')->name('personalizations');
    Route::inertia('/customers', 'admin/AdminCustomers')->name('customers');
    Route::get('/customers/{customer}', function (string $customer) {
        return Inertia::render('admin/AdminCustomerDetail', ['customer' => $customer]);
    })->name('customers.detail');
    Route::inertia('/customer-detail', 'admin/AdminCustomerDetail')->name('customers.detail.alias');

    Route::inertia('/products', 'admin/AdminProducts')->name('products');
    Route::get('/products/{product}/edit', function (string $product) {
        return Inertia::render('admin/AdminProductEdit', ['product' => $product]);
    })->name('products.edit');
    Route::inertia('/product-edit', 'admin/AdminProductEdit')->name('products.edit.alias');
    Route::inertia('/categories', 'admin/AdminCategories')->name('categories');
    Route::inertia('/inventory', 'admin/AdminInventory')->name('inventory');

    Route::inertia('/marketing', 'admin/AdminMarketing')->name('marketing');
    Route::inertia('/reviews', 'admin/AdminReviews')->name('reviews');
    Route::inertia('/team', 'admin/AdminTeam')->name('team');
    Route::inertia('/settings', 'admin/AdminSettings')->name('settings');
});


// admin categories
Route::prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('categories', CategoryController::class)
            ->only(['index', 'store', 'update', 'destroy']);
});

// admin products
Route::prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('products', ProductController::class)
            ->only(['index', 'store', 'update', 'destroy']);
});

// admin customers 

// admin orders
Route::prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('orders', OrderController::class)
            ->only(['index']);
});

// admin team
Route::prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('team', TeamController::class)
            ->only(['index', 'store', 'update', 'destroy']);
});

// admin inventory
