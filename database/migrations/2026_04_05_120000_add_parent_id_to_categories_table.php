<?php

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->foreignId('parent_id')
                ->nullable()
                ->after('id')
                ->constrained('categories')
                ->nullOnDelete();
        });

        foreach (Category::whereNull('parent_id')->cursor() as $cat) {
            if (! Product::where('category_id', $cat->id)->exists()) {
                continue;
            }

            $baseSlug = $cat->slug . '-collection-generale';
            $slug = $baseSlug;
            $n = 0;
            while (Category::where('slug', $slug)->exists()) {
                $n++;
                $slug = $baseSlug . '-' . $n;
            }

            $child = Category::query()->create([
                'name' => 'Collection générale',
                'slug' => $slug,
                'description' => null,
                'image' => null,
                'is_active' => true,
                'sort_order' => 0,
                'parent_id' => $cat->id,
            ]);

            Product::where('category_id', $cat->id)->update(['category_id' => $child->id]);
        }
    }

    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->dropForeign(['parent_id']);
            $table->dropColumn('parent_id');
        });
    }
};
