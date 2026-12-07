<?php

namespace Tests\Feature;

use Tests\TestCase;

class NotFoundTest extends TestCase
{
    public function test_unknown_urls_render_the_custom_not_found_page()
    {
        $this->get('/does-not-exist')
            ->assertNotFound()
            ->assertInertia(fn ($page) => $page
                ->component('store/ErrorPage')
                ->where('status', 404)
                ->where('message', 'Page not found'));
    }
}
