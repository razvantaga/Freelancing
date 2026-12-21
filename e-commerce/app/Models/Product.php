<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Product extends Model
{
    protected $fillable = [
        'category_id',
        'collection_id',
        'name',
        'slug',
        'sku',
        'short_description',
        'description',
        'description_details',
        'features',
        'material',
        'fit',
        'care',
        'origin',
        'price',
        'compare_at_price',
        'cost',
        'badge',
        'is_featured',
        'status',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'description_details' => 'array',
            'features' => 'array',
            'is_featured' => 'boolean',
            'published_at' => 'datetime',
        ];
    }

    /**
     * Get the category associated with this product.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get all images belonging to this product.
     */
    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class);
    }

    /**
     * Get all variants belonging to this product.
     */
    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    /**
     * Get all tags associated with this product.
     */
    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class, 'product_tag');
    }

    /**
     * Get the personalization settings for this product.
     */
    public function personalizationSettings(): HasOne
    {
        return $this->hasOne(ProductPersonalizationSetting::class);
    }

    /**
     * Get all cart items containing this product.
     */
    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Get all order items containing this product.
     */
    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Get all wishlist entries containing this product.
     */
    public function wishlistItems(): HasMany
    {
        return $this->hasMany(WishlistItem::class);
    }

    /**
     * Get all reviews associated with this product.
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Get all inventory rows of this product's variants.
     */
    public function inventory(): HasManyThrough
    {
        return $this->hasManyThrough(Inventory::class, ProductVariant::class);
    }

    /**
     * Add the total stock and low stock threshold across all variants.
     */
    public function scopeWithStock(Builder $query): void
    {
        $query->withSum('inventory as stock', 'quantity')
            ->withSum('inventory as low_stock_threshold', 'low_stock_threshold');
    }

    /**
     * Add the units sold, ignoring cancelled and refunded orders.
     */
    public function scopeWithSold(Builder $query): void
    {
        $query->withSum([
            'orderItems as sold' => fn (Builder $items) => $items->whereHas(
                'order',
                fn (Builder $order) => $order->whereNotIn('status', ['cancelled', 'refunded'])
            ),
        ], 'quantity');
    }

    /**
     * Status shown in the admin table; needs the withStock() scope.
     */
    protected function statusLabel(): Attribute
    {
        return Attribute::get(function (): string {
            if ($this->status !== 'active') {
                return ucfirst($this->status);
            }

            if ($this->stock <= 0) {
                return 'Out of stock';
            }

            if ($this->stock <= $this->low_stock_threshold) {
                return 'Low stock';
            }

            return 'Active';
        });
    }

    /**
     * Personalization type shown in the admin table; needs personalizationSettings loaded.
     */
    protected function personalizationLabel(): Attribute
    {
        return Attribute::get(function (): string {
            $settings = $this->personalizationSettings;

            return match (true) {
                $settings?->allow_text && $settings?->allow_image => 'Text + Image',
                (bool) $settings?->allow_text => 'Text',
                (bool) $settings?->allow_image => 'Image',
                default => 'None',
            };
        });
    }
}
