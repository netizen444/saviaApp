<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
{

    public function authorize(): bool
    { 
        return true; 
    }

    public function rules(): array
    {
        // Usa 'nullable' para permitir actualizaciones parciales
        return [
            'nickname' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string'],
            'birth_date' => ['nullable', 'date'],  
            'gender' => ['nullable', 'string', 'in:male,female,other'],
        ];
    }
}
