<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class SystemCategoriesSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Salario', 'type' => 'income', 'budget_amount' => 0, 'sort_order' => 1],
            ['name' => 'Ingresos extra', 'type' => 'income', 'budget_amount' => 0, 'sort_order' => 2],
            ['name' => 'Arriendo', 'type' => 'expense', 'budget_amount' => 750000, 'sort_order' => 1],
            ['name' => 'Servicios', 'type' => 'expense', 'budget_amount' => 0, 'sort_order' => 2],
            ['name' => 'Alimentación personal', 'type' => 'expense', 'budget_amount' => 500000, 'sort_order' => 3],
            ['name' => 'Gimnasio', 'type' => 'expense', 'budget_amount' => 90000, 'sort_order' => 4],
            ['name' => 'Transporte', 'type' => 'expense', 'budget_amount' => 0, 'sort_order' => 5],
            ['name' => 'Hijos', 'type' => 'expense', 'budget_amount' => 0, 'sort_order' => 6],
            ['name' => 'Otros', 'type' => 'expense', 'budget_amount' => 0, 'sort_order' => 7],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(
                ['name' => $cat['name'], 'user_id' => 1],
                [...$cat, 'user_id' => 1, 'is_system' => true]
            );
        }
    }
}
