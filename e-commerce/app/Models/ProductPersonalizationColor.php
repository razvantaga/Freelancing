<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\Pivot;

class ProductPersonalizationColor extends Pivot
{
    protected $table = 'product_personalization_colors';

    public function personalizationSetting(): BelongsTo
    {
        return $this->belongsTo(ProductPersonalizationSetting::class);
    }

    public function color(): BelongsTo
    {
        return $this->belongsTo(Color::class);
    }
}
