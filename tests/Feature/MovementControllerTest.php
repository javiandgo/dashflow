<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Movement;
use App\Models\PaymentMethod;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MovementControllerTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private Category $category;
    private PaymentMethod $paymentMethod;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
        $this->category = Category::factory()->create([
            'user_id' => $this->user->id,
            'type' => 'expense',
        ]);
        $this->paymentMethod = PaymentMethod::factory()->create([
            'user_id' => $this->user->id,
        ]);
    }

    public function test_index_returns_movements(): void
    {
        Movement::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->get(route('movements.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Movements/Index'));
    }

    public function test_store_creates_movement(): void
    {
        $this->actingAs($this->user)
            ->post(route('movements.store'), [
                'type' => 'expense',
                'category_id' => $this->category->id,
                'description' => 'Test movement',
                'amount' => 50000,
                'payment_method_id' => $this->paymentMethod->id,
                'movement_date' => now()->format('Y-m-d'),
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('movements', [
            'description' => 'Test movement',
            'user_id' => $this->user->id,
        ]);
    }

    public function test_update_modifies_movement(): void
    {
        $movement = Movement::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->put(route('movements.update', $movement), [
                'type' => 'income',
                'category_id' => $this->category->id,
                'description' => 'Updated',
                'amount' => 100000,
                'payment_method_id' => $this->paymentMethod->id,
                'movement_date' => now()->format('Y-m-d'),
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('movements', [
            'id' => $movement->id,
            'description' => 'Updated',
        ]);
    }

    public function test_destroy_removes_movement(): void
    {
        $movement = Movement::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->delete(route('movements.destroy', $movement))
            ->assertRedirect();

        $this->assertDatabaseMissing('movements', ['id' => $movement->id]);
    }

    public function test_cannot_update_others_movement(): void
    {
        $other = User::factory()->create();
        $movement = Movement::factory()->create([
            'user_id' => $other->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->put(route('movements.update', $movement), [
                'type' => 'expense',
                'category_id' => $this->category->id,
                'description' => 'Hacked',
                'amount' => 1,
                'payment_method_id' => $this->paymentMethod->id,
                'movement_date' => now()->format('Y-m-d'),
            ])
            ->assertForbidden();
    }
}
