<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;

use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    
    public function index(): Response
    {
        $customers = User::query()
            ->whereNull('role_id')
            ->withCount('orders')
            ->withSum([
                'orders as spent' => fn ($query) => $query->whereNotIn('status', ['cancelled', 'refunded']),
            ], 'total')
            ->with(['addresses' => fn ($query) => $query->orderByDesc('is_default')])
            ->orderBy('name')
            ->get()
            ->map(function (User $user) {
                $address = $user->addresses->first();
    
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'location' => $address ? $address->city.', '.$address->country_code : '—',
                    'address' => $address?->address,
                    'city' => $address?->city,
                    'postal_code' => $address?->postal_code,
                    'country_code' => $address?->country_code,
                    'orders' => $user->orders_count,
                    'phone' => $address ? $address->phone : '',
                    'newsletter' => (bool) $user->newsletter,
                    'spent' => number_format((float) $user->spent, 2),
                    'joined' => $user->created_at?->format('M Y') ?? '—',
                    // Same thresholds as the segments card.
                    'segment' => match (true) {
                        $user->orders_count >= 10 => 'VIP',
                        $user->orders_count >= 2 => 'Returning',
                        default => 'New',
                    },
                ];
            });
    
        // Share of customers in each segment, in percent.
        $segmentCounts = $customers->countBy('segment');
        $segments = collect(['VIP', 'Returning', 'New'])
            ->mapWithKeys(fn (string $segment) => [
                $segment => (int) round($segmentCounts->get($segment, 0) / max($customers->count(), 1) * 100),
            ]);

        // Every customer with their orders, used by the cards and the monthly chart.
        $customersWithOrders = User::query()->whereNull('role_id')->with('orders')->get();

        return Inertia::render('admin/AdminCustomers', [
            'customers' => $customers,
            'segments' => $segments,
            'stats' => $this->customerStats($customersWithOrders),
            'growth' => $this->customerGrowth($customersWithOrders),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $this->validateCustomer($request);

        $name = Str::squish($validated['name']);

        DB::transaction(function () use ($validated, $name) {
            // Random password: the customer sets their own through a password reset.
            $user = User::create([
                'name' => $name,
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'newsletter' => $validated['newsletter'] ?? false,
                'password' => Str::password(32),
            ]);

            $user->addresses()->create([
                ...$this->splitName($name),
                'address' => $validated['address'],
                'city' => $validated['city'],
                'postal_code' => $validated['postal_code'],
                'country_code' => $validated['country_code'],
                'phone' => $validated['phone'] ?? null,
                'is_default' => true,
            ]);
        });
    
        return redirect()
            ->route('admin.customers.index')
            ->with('success', 'Customer created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // Only customers can be edited here, not team members.
        $user = User::whereNull('role_id')->findOrFail($id);

        $validated = $this->validateCustomer($request, $user);

        $name = Str::squish($validated['name']);

        DB::transaction(function () use ($user, $validated, $name) {
            $user->update([
                'name' => $name,
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'newsletter' => $validated['newsletter'] ?? $user->newsletter,
            ]);

            // Same address as the one shown in the table.
            $address = $user->addresses()->orderByDesc('is_default')->first();

            $addressData = [
                'address' => $validated['address'],
                'city' => $validated['city'],
                'postal_code' => $validated['postal_code'],
                'country_code' => $validated['country_code'],
                'phone' => $validated['phone'] ?? null,
            ];

            if ($address) {
                $address->update($addressData);
            } else {
                $user->addresses()->create([
                    ...$addressData,
                    ...$this->splitName($name),
                    'is_default' => true,
                ]);
            }
        });

        return redirect()
            ->route('admin.customers.index')
            ->with('success', 'Customer updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // Only customers can be deleted here, not team members.
        $user = User::whereNull('role_id')->findOrFail($id);

        // Orders and reviews are kept without an account; addresses and carts are removed.
        $user->delete();

        return redirect()
            ->route('admin.customers.index')
            ->with('success', 'Customer deleted successfully.');
    }

    /**
     * KPI cards shown above the customers table, in the StatCard format.
     */
    private function customerStats(Collection $customers): array
    {
        // Values shown on the cards.
        $current = $this->statsAt($customers, now());

        // The same values at the end of each of the last 8 months, oldest first.
        $lastMonth = $this->lastActiveMonth($customers);
        $trend = [];

        for ($monthsAgo = 7; $monthsAgo >= 0; $monthsAgo--) {
            $monthEnd = $lastMonth->copy()->subMonthsNoOverflow($monthsAgo)->endOfMonth();
            $trend[] = $this->statsAt($customers, $monthEnd->min(now()));
        }

        return [
            [
                'id' => 'customersTotal',
                'label' => 'Total customers',
                'value' => $current['total'],
                'display' => number_format($current['total']),
                'icon' => 'users',
                'color' => 'primary',
                ...$this->trendData(array_column($trend, 'total')),
            ],
            [
                'id' => 'customersReturning',
                'label' => 'Returning rate',
                'value' => $current['returning'],
                'display' => number_format($current['returning'], 1),
                'suffix' => '%',
                'icon' => 'refresh',
                'color' => 'success',
                'format' => 'percent',
                ...$this->trendData(array_column($trend, 'returning')),
            ],
            [
                'id' => 'customersLtv',
                'label' => 'Lifetime value',
                'value' => $current['ltv'],
                'display' => number_format($current['ltv'], 2),
                'suffix' => ' lei',
                'icon' => 'award',
                'color' => 'warning',
                ...$this->trendData(array_column($trend, 'ltv')),
            ],
            [
                'id' => 'customersChurn',
                'label' => 'Churn risk',
                'value' => $current['churn'],
                'display' => number_format($current['churn']),
                'icon' => 'alert-triangle',
                'color' => 'accent',
                ...$this->trendData(array_column($trend, 'churn'), lowerIsBetter: true),
                'caption' => 'customers inactive 90d+',
            ],
        ];
    }

    /**
     * Card values as they were at the given date.
     */
    private function statsAt(Collection $customers, Carbon $date): array
    {
        $total = 0;
        $buyers = 0;
        $returning = 0;
        $spent = 0;
        $churn = 0;

        foreach ($customers as $customer) {
            // Not a customer yet at this date.
            if ($customer->created_at > $date) {
                continue;
            }

            $orders = $customer->orders->where('placed_at', '<=', $date);

            // The sign-up date counts as activity, so new customers are not at risk.
            $lastActivity = $orders->max('placed_at') ?? $customer->created_at;

            $total++;
            $spent += $orders->whereNotIn('status', ['cancelled', 'refunded'])->sum('total');

            if ($orders->count() >= 1) {
                $buyers++;
            }

            if ($orders->count() >= 2) {
                $returning++;
            }

            if ($lastActivity < $date->copy()->subDays(90)) {
                $churn++;
            }
        }

        return [
            'total' => $total,
            'returning' => $buyers > 0 ? round($returning / $buyers * 100, 1) : 0,
            'ltv' => $total > 0 ? round($spent / $total, 2) : 0,
            'churn' => $churn,
        ];
    }

    /**
     * Sparkline and percentage change between its last two months, in the StatCard format.
     */
    private function trendData(array $sparkline, bool $lowerIsBetter = false): array
    {
        [$previous, $last] = array_slice($sparkline, -2);

        // Without a value in the previous month there is no base for a percentage.
        if ($previous == 0) {
            return ['sparkline' => $sparkline, 'change' => null];
        }

        $percent = ($last - $previous) / $previous * 100;
        $isUp = $percent >= 0;
        $tone = $isUp !== $lowerIsBetter ? 'success' : 'danger';

        if ($percent == 0) {
            $tone = 'neutral';
        }

        return [
            'sparkline' => $sparkline,
            'trend' => $isUp ? 'up' : 'down',
            'tone' => $tone,
            'change' => number_format(abs($percent), 1).'%',
            'caption' => 'vs previous month',
        ];
    }

    /**
     * New and returning customers who ordered in each of the last 12 months, oldest first.
     */
    private function customerGrowth(Collection $customers): array
    {
        $lastMonth = $this->lastActiveMonth($customers);
        $months = [];
        $new = [];
        $returning = [];

        for ($monthsAgo = 11; $monthsAgo >= 0; $monthsAgo--) {
            $month = $lastMonth->copy()->subMonthsNoOverflow($monthsAgo);
            $newCount = 0;
            $returningCount = 0;

            foreach ($customers as $customer) {
                $ordersThisMonth = $customer->orders
                    ->whereBetween('placed_at', [$month->copy()->startOfMonth(), $month->copy()->endOfMonth()]);

                if ($ordersThisMonth->isEmpty()) {
                    continue;
                }

                // New in the month of the first order, returning in any later month.
                if ($customer->orders->min('placed_at') >= $month->copy()->startOfMonth()) {
                    $newCount++;
                } else {
                    $returningCount++;
                }
            }

            $months[] = $month->format('M');
            $new[] = $newCount;
            $returning[] = $returningCount;
        }

        return [
            'months' => $months,
            'new' => $new,
            'returning' => $returning,
            'period' => $lastMonth->copy()->subMonthsNoOverflow(11)->format('M Y').' – '.$lastMonth->format('M Y'),
        ];
    }

    /**
     * The month of the latest order or sign-up, where the charts end (now when there are none).
     */
    private function lastActiveMonth(Collection $customers): Carbon
    {
        return Carbon::parse(max(Order::max('placed_at'), $customers->max('created_at')) ?? now());
    }

    /**
     * Validate customer request data; the edited user keeps their own email.
     */
    private function validateCustomer(Request $request, ?User $user = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user?->id)],
            'phone' => ['nullable', 'string', 'max:30'],
            'newsletter' => ['boolean'],
            'address' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:100'],
            'postal_code' => ['required', 'string', 'max:20'],
            'country_code' => ['required', 'string', 'size:2', 'alpha:ascii', 'uppercase'],
        ]);
    }

    /**
     * The form has one name field; the last word is used as the last name.
     */
    private function splitName(string $name): array
    {
        return [
            'first_name' => Str::substr(Str::beforeLast($name, ' '), 0, 100),
            'last_name' => Str::contains($name, ' ') ? Str::substr(Str::afterLast($name, ' '), 0, 100) : '',
        ];
    }
}
