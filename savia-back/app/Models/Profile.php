<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    /** @use HasFactory<\Database\Factories\ProfileFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id', 
        'nickname',
        'bio', 
        'birth_date', 
        'gender'
    ];

    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function attachable() // Usa el nombre 'attachable'
    {
        // Usa 'attachable' porque ese es el prefijo en la tabla 'media'
        return $this->morphOne(Media::class, 'attachable');
    }
}
