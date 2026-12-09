<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderRelationshipsTest extends TestCase
{
    use RefreshDatabase;

    public function test_orders_are_related_to_their_user_and_service(): void
    {
        $user = User::factory()->create();
        $service = Service::create([
            'title' => 'Web development',
            'slug' => 'web-development',
            'description' => 'Custom web application development.',
            'icon' => 'code',
        ]);

        $order = Order::create([
            'user_id' => $user->id,
            'service_id' => $service->id,
            'title' => 'Customer portal',
            'description' => 'Build a customer portal.',
        ]);

        $this->assertSame('customer', $user->fresh()->role);
        $this->assertSame('active', $service->fresh()->status);
        $this->assertSame('pending', $order->fresh()->status);
        $this->assertTrue($order->user->is($user));
        $this->assertTrue($order->service->is($service));
        $this->assertTrue($user->orders()->where('id', $order->id)->exists());
        $this->assertTrue($service->orders()->where('id', $order->id)->exists());
    }
}
