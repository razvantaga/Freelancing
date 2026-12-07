<?php

namespace Tests\Feature;

use Tests\TestCase;

class WishlistTest extends TestCase
{
    public function test_wishlist_page_is_available_at_its_linked_url()
    {
        $this->get(route('wishlist'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('store/WishList'));
    }
}
