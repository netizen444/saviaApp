<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'path',
        'filename',
        'mime_type',
        'type',
        'size',
        'alt_text',
        'uploaded_by_user_id',
        'attachable_id',   // <-- Add this field
        'attachable_type', // <-- Add this field
    ];

    // Asegúrate de que este campo esté en $appends
    protected $appends = ['url'];

    // Accesorio que genera una URL absoluta y completa
    public function getUrlAttribute(): string
    {
        return URL::asset(Storage::url($this->path));
    }


    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploaded_by_user_id');
    }

    public function attachable()
    {
        return $this->morphTo();
    }
}
