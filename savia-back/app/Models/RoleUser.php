<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RoleUser extends Model
{
    /** @use HasFactory<\Database\Factories\RoleUserFactory> */
    use HasFactory;

    protected $table = 'role_user';
    protected $fillable = [
        'role_id', 
        'user_id'
    ];

    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
