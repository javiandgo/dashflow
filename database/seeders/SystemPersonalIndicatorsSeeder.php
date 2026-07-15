<?php

namespace Database\Seeders;

use App\Models\PersonalIndicator;
use Illuminate\Database\Seeder;

class SystemPersonalIndicatorsSeeder extends Seeder
{
    public function run(): void
    {
        $indicators = [
            ['name' => 'Horas de sueño', 'type' => 'numeric', 'icon' => 'moon'],
            ['name' => 'Días de gimnasio', 'type' => 'boolean', 'icon' => 'dumbbell'],
            ['name' => 'Horas ZyntraPOS', 'type' => 'numeric', 'icon' => 'laptop'],
            ['name' => 'Tiempo con hijos', 'type' => 'numeric', 'icon' => 'users'],
            ['name' => 'Estado de ánimo', 'type' => 'rating', 'icon' => 'smile'],
        ];

        foreach ($indicators as $indicator) {
            PersonalIndicator::firstOrCreate(
                ['name' => $indicator['name'], 'user_id' => 1],
                [...$indicator, 'user_id' => 1, 'is_system' => true]
            );
        }
    }
}
