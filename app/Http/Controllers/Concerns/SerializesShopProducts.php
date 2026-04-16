<?php

namespace App\Http\Controllers\Concerns;

use App\Models\Product;

trait SerializesShopProducts
{
    /**
     * @return array<string, mixed>
     */
    protected function serializeProduct(Product $product): array
    {
        $product->loadMissing(['collection.category']);

        $collection = $product->collection;
        $category = $collection->category;

        $gallery = $product->images ?? [];
        $primary = $product->image ? [$product->image] : [];
        $allImages = array_values(array_unique(array_filter(array_merge($primary, $gallery))));

        $img = $allImages[0] ?? '';

        return [
            'id' => (string) $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'description' => $product->description ?? '',
            'price' => (float) $product->price,
            'originalPrice' => $product->original_price !== null ? (float) $product->original_price : null,
            'category' => $category->slug,
            'collectionSlug' => $collection->slug,
            'typeName' => $category->name,
            'collectionName' => $collection->name,
            'image' => $img,
            'images' => count($allImages) > 0 ? $allImages : ($img !== '' ? [$img] : []),
            'inStock' => (bool) $product->in_stock,
            'rating' => (float) $product->rating,
            'reviewCount' => (int) $product->review_count,
            'tags' => $product->tags ?? [],
            'benefits' => $product->benefits ?? [],
            'ingredients' => $product->ingredients ?? [],
            'weight' => $product->weight,
            'isFeatured' => (bool) $product->is_featured,
        ];
    }
}
