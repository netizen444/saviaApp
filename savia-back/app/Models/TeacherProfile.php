<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TeacherProfile extends Model
{
    /** @use HasFactory<\Database\Factories\TeacherProfileFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'full_name',
        'full_last_name',
        'phone',
        'alt_contact',
        'institutional_email',
        'bio',
        'address',
        'school_grade',
        'subject',
        'institution'
    ];
    
    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
