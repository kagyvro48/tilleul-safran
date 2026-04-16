<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresPublicUploads;
use App\Http\Controllers\Controller;
use App\Models\Collection;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    use StoresPublicUploads;

    public function index(Request $request)
    {
        $query = Product::with(['collection.category']);

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('collection')) {
            $query->where('collection_id', $request->collection);
        }

        $products = $query->latest()->paginate(15)->through(fn (Product $product) => [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'price' => $product->price,
            'original_price' => $product->original_price,
            'image' => $product->image,
            'category' => $product->collection
                ? $product->collection->category->name . ' › ' . $product->collection->name
                : null,
            'collection_id' => $product->collection_id,
            'in_stock' => $product->in_stock,
            'stock_quantity' => $product->stock_quantity,
            'is_active' => $product->is_active,
            'is_featured' => $product->is_featured,
            'created_at' => $product->created_at->format('d/m/Y'),
        ]);

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'collections' => $this->collectionsForProductForm(),
            'filters' => $request->only(['search', 'collection']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Products/Form', [
            'collections' => $this->collectionsForProductForm(),
            'product' => null,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validatedProductPayload($request);

        $validated['slug'] = $this->uniqueProductSlug($validated['name']);

        if ($request->hasFile('image_file')) {
            $validated['image'] = $this->storePublicImage($request->file('image_file'), 'products');
        }

        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', [], 'products');

        unset($validated['image_file'], $validated['gallery_files']);

        Product::create($validated);

        return redirect()->route('admin.products.index')
            ->with('success', 'Produit créé avec succès.');
    }

    public function edit(Product $product)
    {
        return Inertia::render('Admin/Products/Form', [
            'collections' => $this->collectionsForProductForm(),
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'collection_id' => $product->collection_id,
                'description' => $product->description,
                'price' => $product->price,
                'original_price' => $product->original_price,
                'image' => $product->image,
                'images' => $product->images ?? [],
                'weight' => $product->weight,
                'tags' => $product->tags ?? [],
                'benefits' => $product->benefits ?? [],
                'ingredients' => $product->ingredients ?? [],
                'in_stock' => $product->in_stock,
                'stock_quantity' => $product->stock_quantity,
                'is_active' => $product->is_active,
                'is_featured' => $product->is_featured,
            ],
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $this->validatedProductPayload($request);

        $validated['slug'] = $this->uniqueProductSlug($validated['name'], $product->id);

        if ($request->hasFile('image_file')) {
            $this->deleteStoredPublicFile($product->image);
            $validated['image'] = $this->storePublicImage($request->file('image_file'), 'products');
        }

        $existingImages = $product->images ?? [];
        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', $existingImages, 'products');

        unset($validated['image_file'], $validated['gallery_files']);

        $product->update($validated);

        return redirect()->route('admin.products.index')
            ->with('success', 'Produit mis à jour avec succès.');
    }

    public function destroy(Product $product)
    {
        $this->deleteStoredPublicFile($product->image);
        $this->deleteManyStoredFiles($product->images);
        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Produit supprimé avec succès.');
    }

    private function collectionsForProductForm(): array
    {
        return Collection::query()
            ->with('category:id,name')
            ->orderBy('category_id')
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Collection $c) => [
                'id' => $c->id,
                'name' => $c->name,
                'label' => $c->category->name . ' › ' . $c->name,
            ])
            ->all();
    }

    private function validatedProductPayload(Request $request): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'collection_id' => 'required|exists:collections,id',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'image' => 'nullable|string|max:2048',
            'weight' => 'nullable|string',
            'tags' => 'nullable|array',
            'benefits' => 'nullable|array',
            'ingredients' => 'nullable|array',
            'in_stock' => 'boolean',
            'stock_quantity' => 'integer|min:0',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
            'image_file' => 'nullable|image|max:5120',
            'gallery_files' => 'nullable|array',
            'gallery_files.*' => 'image|max:5120',
        ]);
    }

    private function uniqueProductSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $n = 0;

        while (true) {
            $q = Product::query()->where('slug', $slug);
            if ($ignoreId !== null) {
                $q->where('id', '!=', $ignoreId);
            }
            if (! $q->exists()) {
                break;
            }
            $n++;
            $slug = $base . '-' . $n;
        }

        return $slug;
    }
}
