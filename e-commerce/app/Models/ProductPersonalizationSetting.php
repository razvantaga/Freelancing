<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class ProductPersonalizationSetting extends Model
{
    /**
     * Get the product associated with these settings.
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Get all available fonts for personalization.
     */
    public function fonts(): BelongsToMany
    {
        return $this->belongsToMany(
            Font::class,
            'product_personalization_fonts'
        );
    }

    /**
     * Get all available colors for personalization.
     */
    public function colors(): BelongsToMany
    {
        return $this->belongsToMany(
            Color::class,
            'product_personalization_colors'
        );
    }
}
