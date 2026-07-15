<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CategoryControllerTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_index_returns_categories(): void
    {
        Category::factory()->create(['user_id' => $this->user->id, 'name' => 'Test']);

        $this->actingAs($this->user)
            ->get(route('categories.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Categories/Index'));
    }

    public function test_store_creates_category(): void
    {
        $this->actingAs($this->user)
            ->post(route('categories.store'), [
                'name' => 'Nueva Categoría',
                'type' => 'expense',
                'budget_amount' => 100000,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('categories', [
            'name' => 'Nueva Categoría',
            'user_id' => $this->user->id,
        ]);
    }

    public function test_update_modifies_category(): void
    {
        $category = Category::factory()->create(['user_id' => $this->user->id]);

        $this->actingAs($this->user)
            ->put(route('categories.update', $category), [
                'name' => 'Actualizada',
                'type' => 'income',
                'budget_amount' => 0,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('categories', [
            'id' => $category->id,
            'name' => 'Actualizada',
        ]);
    }

    public function test_destroy_removes_category(): void
    {
        $category = Category::factory()->create(['user_id' => $this->user->id]);

        $this->actingAs($this->user)
            ->delete(route('categories.destroy', $category))
            ->assertRedirect();

        $this->assertDatabaseMissing('categories', ['id' => $category->id]);
    }

    public function test_unauthorized_user_cannot_delete_others_category(): void
    {
        $other = User::factory()->create();
        $category = Category::factory()->create(['user_id' => $other->id]);

        $this->actingAs($this->user)
            ->delete(route('categories.destroy', $category))
            ->assertForbidden();
    }
}
