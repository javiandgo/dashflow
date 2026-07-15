<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Movement;
use App\Models\PaymentMethod;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class MovementFactory extends Factory
{
    protected $model = Movement::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'type' => fake()->randomElement(['income', 'expense']),
            'category_id' => Category::factory(),
            'income_source_id' => null,
            'description' => fake()->sentence(),
            'amount' => fake()->randomFloat(2, 1000, 5000000),
            'payment_method_id' => PaymentMethod::factory(),
            'movement_date' => fake()->date(),
            'notes' => fake()->optional()->sentence(),
        ];
    }
}
