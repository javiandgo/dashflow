<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@dashflow.com'],
            [
                'name' => 'Admin',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        $this->call([
            SystemCategoriesSeeder::class,
            SystemPaymentMethodsSeeder::class,
            SystemPersonalIndicatorsSeeder::class,
        ]);
    }
}
