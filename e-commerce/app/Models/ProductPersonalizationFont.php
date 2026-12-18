<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\Pivot;

class ProductPersonalizationFont extends Pivot
{
    protected $table = 'product_personalization_fonts';

    public function personalizationSetting(): BelongsTo
    {
        return $this->belongsTo(ProductPersonalizationSetting::class);
    }

    public function font(): BelongsTo
    {
        return $this->belongsTo(Font::class);
    }
}
