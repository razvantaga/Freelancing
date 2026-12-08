<?php

namespace Tests\Feature;

use Tests\TestCase;

class AdminRoutesTest extends TestCase
{
    public function test_admin_pages_are_available()
    {
        $pages = [
            '/admin' => 'admin/AdminDashboard',
            '/admin/login' => 'admin/AdminLogin',
            '/admin/dashboard' => 'admin/AdminDashboard',
            '/admin/analytics' => 'admin/AdminAnalytics',
            '/admin/reports' => 'admin/AdminReports',
            '/admin/orders' => 'admin/AdminOrders',
            '/admin/personalizations' => 'admin/AdminPersonalizations',
            '/admin/customers' => 'admin/AdminCustomers',
            '/admin/products' => 'admin/AdminProducts',
            '/admin/categories' => 'admin/AdminCategories',
            '/admin/inventory' => 'admin/AdminInventory',
            '/admin/marketing' => 'admin/AdminMarketing',
            '/admin/reviews' => 'admin/AdminReviews',
            '/admin/team' => 'admin/AdminTeam',
            '/admin/settings' => 'admin/AdminSettings',
        ];

        foreach ($pages as $uri => $component) {
            $this->get($uri)
                ->assertOk()
                ->assertInertia(fn ($page) => $page->component($component));
        }
    }

    public function test_admin_detail_pages_accept_dynamic_identifiers()
    {
        $this->get('/admin/orders/NW-10482')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('admin/AdminOrderDetail')
                ->where('order', 'NW-10482'));

        $this->get('/admin/customers/maria-ionescu')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('admin/AdminCustomerDetail')
                ->where('customer', 'maria-ionescu'));

        $this->get('/admin/products/nw-ts-101/edit')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('admin/AdminProductEdit')
                ->where('product', 'nw-ts-101'));
    }
}
