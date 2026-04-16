<?php

use App\Models\Category;
use App\Models\Collection;
use App\Models\Product;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('collections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->restrictOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('image')->nullable();
            $table->json('images')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->json('images')->nullable()->after('image');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('collection_id')->nullable()->after('id')->constrained()->nullOnDelete();
        });

        $idMap = [];

        foreach (Category::query()->whereNotNull('parent_id')->orderBy('id')->cursor() as $child) {
            $collection = Collection::query()->create([
                'category_id' => $child->parent_id,
                'name' => $child->name,
                'slug' => $this->uniqueCollectionSlug($child->slug),
                'description' => $child->description,
                'image' => $child->image,
                'images' => null,
                'is_active' => $child->is_active,
                'sort_order' => $child->sort_order,
            ]);
            $idMap[$child->id] = $collection->id;
        }

        foreach (Product::query()->cursor() as $product) {
            if (isset($idMap[$product->category_id])) {
                $product->update(['collection_id' => $idMap[$product->category_id]]);

                continue;
            }

            $root = Category::query()->find($product->category_id);
            if ($root !== null && $root->parent_id === null) {
                $collection = Collection::query()->firstOrCreate(
                    [
                        'category_id' => $root->id,
                        'slug' => $root->slug . '-rattachement-direct',
                    ],
                    [
                        'name' => 'Rattachement direct',
                        'description' => null,
                        'image' => null,
                        'images' => null,
                        'is_active' => true,
                        'sort_order' => 999,
                    ]
                );
                $product->update(['collection_id' => $collection->id]);
            }
        }

        Schema::table('products', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->dropColumn('category_id');
        });

        if (Product::query()->whereNull('collection_id')->exists()) {
            throw new \RuntimeException('Des produits n’ont pas pu être rattachés à une collection. Vérifiez les category_id des produits.');
        }

        if (DB::getDriverName() === 'mysql') {
            Schema::table('products', function (Blueprint $table) {
                $table->dropForeign(['collection_id']);
            });
            DB::statement('ALTER TABLE products MODIFY collection_id BIGINT UNSIGNED NOT NULL');
            Schema::table('products', function (Blueprint $table) {
                $table->foreign('collection_id')->references('id')->on('collections')->restrictOnDelete();
            });
        }

        Category::query()->whereNotNull('parent_id')->delete();

        Schema::table('categories', function (Blueprint $table) {
            $table->dropForeign(['parent_id']);
            $table->dropColumn('parent_id');
        });
    }

    public function down(): void
    {
        throw new \RuntimeException('Cette migration ne peut pas être annulée automatiquement.');
    }

    private function uniqueCollectionSlug(string $base): string
    {
        $slug = $base;
        $n = 0;

        while (DB::table('collections')->where('slug', $slug)->exists()) {
            $n++;
            $slug = $base . '-' . $n;
        }

        return $slug;
    }
};
