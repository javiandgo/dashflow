<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('crm_contacts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->enum('type', ['prospect', 'client']);
            $table->string('status');
            $table->boolean('is_recurring')->default(false);
            $table->decimal('license_value', 12, 2)->default(0);
            $table->decimal('monthly_support', 12, 2)->default(0);
            $table->date('next_follow_up')->nullable();
            $table->text('next_action')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('crm_contacts');
    }
};
