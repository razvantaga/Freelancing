<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    public function role(): belongsToMany
    {
        return $this->belongsToMany(Permission::class);
    }
}
