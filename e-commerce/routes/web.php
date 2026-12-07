<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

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
