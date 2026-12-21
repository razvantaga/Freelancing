<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Collection as ProductCollection;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        // select() must come before the scopes, which add aggregate columns.
        $products = Product::query()
            ->select(['id', 'category_id', 'name', 'sku', 'price', 'status'])
            ->withStock()
            ->withSold()
            ->with([
                'category:id,name',
                'personalizationSettings:product_id,allow_text,allow_image',
            ])
            ->orderBy('name')
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'sku' => $product->sku,
                'category' => $product->category?->name,
                'personalization' => $product->personalization_label,
                'price' => $product->price,
                'stock' => (int) $product->stock,
                'sold' => (int) $product->sold,
                'status' => $product->status_label,
            ]);

        return Inertia::render('admin/AdminProducts', [
            'products' => $products,
            'stats' => $this->productStats($products),
            // Options for the Organization section of the product modal.
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
            'collections' => ProductCollection::query()->orderBy('name')->get(['id', 'name']),
            // Only loaded by a partial reload: router.reload({ only: ['editingProduct'], data: { edit: id } }).
            'editingProduct' => Inertia::optional(
                fn () => $this->productDetails($request->integer('edit'))
            ),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request);

        Product::create($validated);

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $this->validateProduct($request, $product);

        $product->update($validated);

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product deleted successfully.');
    }

    /**
     * Validate product request data and generate the slug.
     */
    private function validateProduct(Request $request, ?Product $product = null): array
    {
        $request->merge([
            'slug' => Str::slug((string) $request->input('name')),
        ]);

        return $request->validate([
            // General information
            'name' => ['required', 'string', 'max:255'],
            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('products', 'slug')->ignore($product?->id),
            ],
            'sku' => [
                'required',
                'string',
                'max:64',
                Rule::unique('products', 'sku')->ignore($product?->id),
            ],
            'short_description' => ['nullable', 'string', 'max:500'],
            'description' => ['nullable', 'string'],
            'description_details' => ['nullable', 'array'],
            'features' => ['nullable', 'array'],
            'material' => ['nullable', 'string', 'max:255'],
            'fit' => ['nullable', 'string', 'max:100'],
            'care' => ['nullable', 'string', 'max:255'],
            'origin' => ['nullable', 'string', 'max:100'],
            'badge' => ['nullable', 'string', 'max:50'],

            // Pricing
            'price' => ['required', 'numeric', 'gt:0', 'max:99999999.99'],
            'compare_at_price' => [
                'nullable',
                'numeric',
                'gt:price',
                'max:99999999.99',
            ],
            'cost' => ['nullable', 'numeric', 'min:0', 'max:99999999.99'],

            // Organization
            'category_id' => ['nullable', 'integer', 'exists:categories,id'],
            'collection_id' => [
                'nullable',
                'integer',
                'exists:product_collections,id',
            ],

            // Publishing
            'is_featured' => ['sometimes', 'boolean'],
            'status' => [
                'required',
                Rule::in(['active', 'draft', 'scheduled', 'archived']),
            ],
            'published_at' => [
                'nullable',
                'required_if:status,scheduled',
                'date',
            ],
        ]);
    }

    /**
     * Full product data for the edit modal, or null when it does not exist.
     */
    private function productDetails(int $productId): ?Product
    {
        return Product::query()
            ->withStock()
            ->with([
                'category:id,name',
                'images' => fn ($query) => $query->orderBy('sort_order'),
                'tags:id,name,slug',
                'inventory',
                'personalizationSettings',
            ])
            ->find($productId);
    }

    /**
     * KPI cards shown above the products table, in the StatCard format.
     */
    private function productStats(Collection $products): array
    {
        $total = $products->count();
        $personalizable = $products->where('personalization', '!=', 'None')->count();
        $lowStock = $products->whereIn('status', ['Low stock', 'Out of stock'])->count();

        // End of each of the last 8 months, oldest first.
        $monthEnds = collect(range(7, 0))
            ->map(fn (int $monthsAgo) => now()->subMonthsNoOverflow($monthsAgo)->endOfMonth());

        $productTrend = $monthEnds
            ->map(fn ($monthEnd) => Product::query()->where('created_at', '<=', $monthEnd)->count())
            ->all();

        $addedThisMonth = Product::query()
            ->where('created_at', '>=', now()->startOfMonth())
            ->count();

        $publishedReviews = Review::query()->where('status', 'published');

        $ratingTrend = $monthEnds
            ->map(function ($monthEnd) use ($publishedReviews) {
                $average = (clone $publishedReviews)->where('created_at', '<=', $monthEnd)->avg('rating');

                return $average === null ? null : round((float) $average, 1);
            })
            ->all();

        $averageRating = (clone $publishedReviews)->avg('rating');
        $previousRating = $ratingTrend[count($ratingTrend) - 2];
        $ratingChange = $averageRating === null || $previousRating === null
            ? null
            : round((float) $averageRating, 1) - $previousRating;

        return [
            [
                'id' => 'productsTotal',
                'label' => 'Total products',
                'value' => $total,
                'display' => (string) $total,
                'icon' => 'package',
                'color' => 'primary',
                'trend' => 'up',
                'change' => (string) $addedThisMonth,
                'caption' => 'added this month',
                'sparkline' => $productTrend,
            ],
            [
                'id' => 'productsCustom',
                'label' => 'Personalizable',
                'value' => $total > 0 ? round($personalizable / $total * 100) : 0,
                'display' => (string) ($total > 0 ? round($personalizable / $total * 100) : 0),
                'suffix' => '%',
                'icon' => 'palette',
                'color' => 'accent',
                'change' => null,
            ],
            [
                'id' => 'productsLow',
                'label' => 'Low stock',
                'value' => $lowStock,
                'display' => (string) $lowStock,
                'icon' => 'alert-triangle',
                'color' => 'warning',
                'change' => null,
            ],
            [
                'id' => 'productsRating',
                'label' => 'Average rating',
                'value' => $averageRating === null ? null : round((float) $averageRating, 1),
                'display' => $averageRating === null ? '—' : number_format((float) $averageRating, 1),
                'icon' => 'star',
                'color' => 'success',
                'trend' => $ratingChange !== null && $ratingChange < 0 ? 'down' : 'up',
                'change' => $ratingChange === null ? null : number_format(abs($ratingChange), 1),
                'sparkline' => $averageRating === null ? null : $ratingTrend,
            ],
        ];
    }
}
