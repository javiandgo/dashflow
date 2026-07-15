<?php

namespace Database\Seeders;

use App\Models\PaymentMethod;
use Illuminate\Database\Seeder;

class SystemPaymentMethodsSeeder extends Seeder
{
    public function run(): void
    {
        $methods = [
            'Efectivo',
            'Transferencia bancaria',
            'Llave',
            'Nequi',
            'Daviplata',
            'Tarjeta débito',
            'Tarjeta crédito',
            'PayPal',
        ];

        foreach ($methods as $name) {
            PaymentMethod::firstOrCreate(
                ['name' => $name, 'user_id' => 1],
                ['user_id' => 1, 'is_system' => true]
            );
        }
    }
}
