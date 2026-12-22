<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $orders = Order::query()
            ->select([
                'id',
                'number',
                'user_id',
                'email',
                'status',
                'payment_method_id',
                'total',
                'placed_at',
                'created_at',
            ])
            ->with([
                'user:id,name',
                'paymentMethod:id,title',
                'addresses:id,order_id,type,first_name,last_name',
                'items:id,order_id,personalization_type',
            ])
            ->withSum('items as items_count', 'quantity')
            ->latest('created_at')
            ->get()
            ->map(function (Order $order) {
                // Prefer the shipping address, then billing.
                $address = $order->addresses->firstWhere('type', 'shipping')
                    ?? $order->addresses->firstWhere('type', 'billing');

                // Prefer the checkout address name, then the account name.
                $customer = $address
                    ? trim($address->first_name . ' ' . $address->last_name)
                    : ($order->user?->name ?? 'Guest');

                // Collect unique personalization types from all order items.
                $types = $order->items
                    ->pluck('personalization_type')
                    ->unique();

                $hasText = $types->contains(fn ($type) =>
                    in_array($type, ['text', 'text_image'])
                );

                $hasImage = $types->contains(fn ($type) =>
                    in_array($type, ['image', 'text_image'])
                );

                $personalization = match (true) {
                    $hasText && $hasImage => 'Text + Image',
                    $hasText => 'Text',
                    $hasImage => 'Image',
                    default => 'None',
                };

                return [
                    'id' => $order->number,
                    'customer' => $customer,
                    'email' => $order->email,
                    'date' => ($order->placed_at ?? $order->created_at)
                        ->format('M d, Y'),
                    'items' => (int) ($order->items_count ?? 0),
                    'total' => $order->total,
                    'payment' => $order->paymentMethod?->title ?? '—',
                    'status' => ucfirst($order->status),
                    'personalization' => $personalization,
                ];
            });

        return Inertia::render('admin/AdminOrders', [
            'orders' => $orders,
            'stats' => $this->orderStats($orders),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    /**
     * KPI cards shown above the orders table, in the StatCard format.
     */
    public function orderStats(Collection $orders): array
    {
        // Statuses are already capitalised by index().
        $pending = $orders->where('status', 'Pending')->count();
        $inProduction = $orders->where('status', 'Processing')->count();
        $shipped = $orders->where('status', 'Shipped')->count();
        $delivered = $orders->where('status', 'Delivered')->count();

        // Placement date of every order, to count them per status at each month end.
        $placedOrders = Order::query()
            ->get(['status', 'placed_at', 'created_at'])
            ->map(fn (Order $order) => [
                'status' => $order->status,
                'placed_at' => $order->placed_at ?? $order->created_at,
            ]);

        // The trend ends at the month of the latest order (or now when there are none),
        // so it does not flatten when no orders were placed recently.
        $lastMonth = $placedOrders->max('placed_at') ?? now();

        // End of each of the 8 months up to $lastMonth, oldest first.
        $monthEnds = collect(range(7, 0))
            ->map(fn (int $monthsAgo) => $lastMonth->copy()->subMonthsNoOverflow($monthsAgo)->endOfMonth());

        // Orders with this status placed up to each month end; the last point is the card value.
        $statusTrend = fn (string $status) => $monthEnds
            ->map(fn ($monthEnd) => $placedOrders
                ->where('status', $status)
                ->filter(fn (array $order) => $order['placed_at'] <= $monthEnd)
                ->count())
            ->all();

        // Percentage change between the last two months of a trend, in the StatCard format.
        // Pending orders are better when they go down, so their colours are inverted.
        $trendChange = function (array $trend, bool $lowerIsBetter = false): array {
            $current = end($trend);
            $previous = $trend[count($trend) - 2];

            // Without orders in the previous month there is no base for a percentage.
            if ($previous === 0) {
                return ['change' => null];
            }

            $percent = ($current - $previous) / $previous * 100;
            $isUp = $percent >= 0;

            return [
                'trend' => $isUp ? 'up' : 'down',
                // A tone missing from TREND_TEXT renders in the neutral brand colour.
                'tone' => match (true) {
                    $percent == 0 => 'neutral',
                    $isUp !== $lowerIsBetter => 'success',
                    default => 'danger',
                },
                'change' => number_format(abs($percent), 1).'%',
                'caption' => 'vs previous month',
            ];
        };

        $trends = [
            'pending' => $statusTrend('pending'),
            'processing' => $statusTrend('processing'),
            'shipped' => $statusTrend('shipped'),
            'delivered' => $statusTrend('delivered'),
        ];

        return [
            [
                'id' => 'pending',
                'label' => 'Pending',
                'value' => $pending,
                'display' => number_format($pending),
                'icon' => 'clock',
                'color' => 'warning',
                'sparkline' => $trends['pending'],
                ...$trendChange($trends['pending'], lowerIsBetter: true),
            ],
            [
                'id' => 'processing',
                'label' => 'In production',
                'value' => $inProduction,
                'display' => number_format($inProduction),
                'icon' => 'printer',
                'color' => 'primary',
                'sparkline' => $trends['processing'],
                ...$trendChange($trends['processing']),
            ],
            [
                'id' => 'shipped',
                'label' => 'Shipped',
                'value' => $shipped,
                'display' => number_format($shipped),
                'icon' => 'truck',
                'color' => 'info',
                'sparkline' => $trends['shipped'],
                ...$trendChange($trends['shipped']),
            ],
            [
                'id' => 'delivered',
                'label' => 'Delivered',
                'value' => $delivered,
                'display' => number_format($delivered),
                'icon' => 'check-circle',
                'color' => 'success',
                'sparkline' => $trends['delivered'],
                ...$trendChange($trends['delivered']),
            ],
        ];
    }
}
