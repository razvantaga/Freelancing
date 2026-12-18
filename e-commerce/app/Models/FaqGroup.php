<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FaqGroup extends Model
{
    /**
     * Get all FAQs belonging to this group.
     */
    public function faqs(): HasMany
    {
        return $this->hasMany(Faq::class, 'faq_group_id');
    }
}
