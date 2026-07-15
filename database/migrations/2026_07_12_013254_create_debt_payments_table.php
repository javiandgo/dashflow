<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('debt_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('debt_id')->constrained()->cascadeOnDelete();
            $table->decimal('expected_amount', 12, 2);
            $table->decimal('real_amount', 12, 2);
            $table->decimal('difference', 12, 2);
            $table->text('difference_reason')->nullable();
            $table->date('payment_date');
            $table->decimal('new_balance', 12, 2);
            $table->boolean('is_extraordinary')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('debt_payments');
    }
};
