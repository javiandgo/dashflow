<?php

namespace Tests\Feature;

use App\Models\Debt;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DebtControllerTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_index_returns_debts(): void
    {
        Debt::factory()->create(['user_id' => $this->user->id]);

        $this->actingAs($this->user)
            ->get(route('debts.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Debts/Index'));
    }

    public function test_store_creates_debt(): void
    {
        $this->actingAs($this->user)
            ->post(route('debts.store'), [
                'creditor' => 'Banco Test',
                'initial_balance' => 1000000,
                'current_balance' => 800000,
                'interest_rate' => 1.5,
                'monthly_payment' => 100000,
                'payment_type' => 'fixed',
                'start_date' => now()->format('Y-m-d'),
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('debts', [
            'creditor' => 'Banco Test',
            'user_id' => $this->user->id,
        ]);
    }

    public function test_strategies_redirects_when_no_debts(): void
    {
        $this->actingAs($this->user)
            ->get(route('debts.strategies'))
            ->assertRedirect();
    }

    public function test_destroy_removes_debt(): void
    {
        $debt = Debt::factory()->create(['user_id' => $this->user->id]);

        $this->actingAs($this->user)
            ->delete(route('debts.destroy', $debt))
            ->assertRedirect();

        $this->assertDatabaseMissing('debts', ['id' => $debt->id]);
    }
}
