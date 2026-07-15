<?php

namespace Database\Factories;

use App\Models\Debt;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class DebtFactory extends Factory
{
    protected $model = Debt::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'creditor' => fake()->company(),
            'initial_balance' => fake()->randomFloat(2, 100000, 10000000),
            'current_balance' => fake()->randomFloat(2, 50000, 5000000),
            'interest_rate' => fake()->randomFloat(2, 0, 5),
            'monthly_payment' => fake()->randomFloat(2, 10000, 500000),
            'payment_type' => fake()->randomElement(['fixed', 'variable']),
            'start_date' => fake()->date(),
        ];
    }
}
