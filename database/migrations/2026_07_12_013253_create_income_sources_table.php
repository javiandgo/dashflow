<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('income_sources', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->enum('type', ['recurrent', 'variable']);
            $table->decimal('amount', 12, 2)->nullable();
            $table->enum('frequency', ['monthly', 'biweekly', 'weekly'])->nullable();
            $table->tinyInteger('period_start')->nullable();
            $table->tinyInteger('period_end')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('income_sources');
    }
};
