<?php

namespace Database\Factories;

use App\Models\IncomeSource;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class IncomeSourceFactory extends Factory
{
    protected $model = IncomeSource::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->randomElement(['Salario', 'Freelance', 'Alquileres', 'Dividendos']),
            'type' => fake()->randomElement(['recurrent', 'variable']),
            'amount' => fake()->randomFloat(2, 100000, 10000000),
            'frequency' => fake()->randomElement(['monthly', 'biweekly', 'weekly']),
            'is_active' => true,
        ];
    }
}
