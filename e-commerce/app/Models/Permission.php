<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Permission extends Model
{
    public function role(): belongsToMany
    {
        return $this->belongsToMany(Role::class);
    }

    public function users(): hasMany
    {
        return $this->hasMany(User::class);
    }
}
