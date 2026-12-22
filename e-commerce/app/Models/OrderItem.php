<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class OrderItem extends Model
{

protected $casts = [
    'unit_price' => 'decimal:2',
    'personalization_fee' => 'decimal:2',
    'quantity' => 'integer',
    'total' => 'decimal:2',
];

    /**
     * Get the order associated with this item.
     */
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * Get the product associated with this item.
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Get the product variant associated with this item.
     */
    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class, 'product_variant_id');
    }

    /**
     * Get the personalization design associated with this item.
     */
    public function design(): HasOne
    {
        return $this->hasOne(OrderItemDesign::class);
    }
}
