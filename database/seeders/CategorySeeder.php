<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Collection;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $tree = [
            [
                'name' => 'Thés',
                'slug' => 'thes',
                'description' => 'Thés verts, noirs et parfumés',
                'image' => 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=600',
                'sort_order' => 1,
                'collections' => ['Collection Ottomane', 'Collection Lévisienne', 'Collection Sahélienne'],
            ],
            [
                'name' => 'Tisanes',
                'slug' => 'tisanes',
                'description' => 'Infusions et mélanges sans théine',
                'image' => 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=600',
                'sort_order' => 2,
                'collections' => ['Collection Ottomane', 'Collection Lévisienne', 'Collection Sahélienne'],
            ],
            [
                'name' => 'Épices',
                'slug' => 'epices',
                'description' => 'Épices et mélanges d’épices',
                'image' => 'https://images.pexels.com/photos/4198025/pexels-photo-4198025.jpeg?auto=compress&cs=tinysrgb&w=600',
                'sort_order' => 3,
                'collections' => ['Collection Ottomane', 'Collection Lévisienne', 'Collection Sahélienne'],
            ],
            [
                'name' => 'Accessoires',
                'slug' => 'accessoires',
                'description' => 'Théières, filtres et accessoires de dégustation',
                'image' => 'https://images.pexels.com/photos/4052388/pexels-photo-4052388.jpeg?auto=compress&cs=tinysrgb&w=600',
                'sort_order' => 4,
                'collections' => ['Collection Ottomane', 'Collection Lévisienne', 'Collection Sahélienne'],
            ],
        ];

        foreach ($tree as $row) {
            $collectionNames = $row['collections'];
            unset($row['collections']);

            $type = Category::updateOrCreate(
                ['slug' => $row['slug']],
                [
                    'name' => $row['name'],
                    'description' => $row['description'],
                    'image' => $row['image'],
                    'images' => null,
                    'is_active' => true,
                    'sort_order' => $row['sort_order'],
                ]
            );

            $sort = 0;
            foreach ($collectionNames as $collectionName) {
                $sort++;

                $existing = Collection::query()
                    ->where('category_id', $type->id)
                    ->where('name', $collectionName)
                    ->first();

                $baseSlug = Str::slug($type->slug . '-' . Str::slug($collectionName));
                $slug = $baseSlug;
                $n = 0;
                while (Collection::query()->where('slug', $slug)->when($existing, fn ($q) => $q->where('id', '!=', $existing->id))->exists()) {
                    $n++;
                    $slug = $baseSlug . '-' . $n;
                }

                if ($existing) {
                    $existing->update([
                        'slug' => $slug,
                        'sort_order' => $sort,
                        'is_active' => true,
                    ]);

                    continue;
                }

                Collection::create([
                    'category_id' => $type->id,
                    'name' => $collectionName,
                    'slug' => $slug,
                    'description' => null,
                    'image' => null,
                    'images' => null,
                    'is_active' => true,
                    'sort_order' => $sort,
                ]);
            }
        }
    }
}
