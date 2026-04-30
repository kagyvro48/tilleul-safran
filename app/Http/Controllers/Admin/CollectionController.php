<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresPublicUploads;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Collection;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CollectionController extends Controller
{
    use StoresPublicUploads;

    private const UPLOAD_FOLDER = 'collections';

    public function index(Request $request)
    {
        $query = Collection::query()->with('category')->withCount('products');

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        $collections = $query->orderBy('category_id')->orderBy('sort_order')->get()->map(fn (Collection $c) => [
            'id' => $c->id,
            'name' => $c->name,
            'slug' => $c->slug,
            'category_id' => $c->category_id,
            'category_name' => $c->category->name,
            'image' => $this->normalizePublicUrl($c->image),
            'is_active' => $c->is_active,
            'sort_order' => $c->sort_order,
            'products_count' => $c->products_count,
        ]);

        return Inertia::render('Admin/Collections/Index', [
            'collections' => $collections,
            'categories' => Category::query()->orderBy('sort_order')->get(['id', 'name']),
            'filters' => $request->only(['category_id']),
        ]);
    }

    public function create(Request $request)
    {
        $categoryId = $request->query('category_id');

        return Inertia::render('Admin/Collections/Form', [
            'collection' => null,
            'categories' => Category::query()->orderBy('sort_order')->get(['id', 'name']),
            'prefillCategoryId' => $categoryId ? (int) $categoryId : null,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validatedCollection($request);

        $category = Category::findOrFail($validated['category_id']);
        $validated['slug'] = $this->uniqueCollectionSlug($category, $validated['name']);
        $validated['image'] = $this->normalizePublicUrl($validated['image'] ?? null);
        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', [], self::UPLOAD_FOLDER);

        if ($request->hasFile('image_file')) {
            $validated['image'] = $this->storePublicImage($request->file('image_file'), self::UPLOAD_FOLDER);
        }

        unset($validated['image_file'], $validated['gallery_files']);

        Collection::create($validated);

        return redirect()->route('admin.collections.index', ['category_id' => $validated['category_id']])
            ->with('success', 'Collection créée avec succès.');
    }

    public function edit(Collection $collection)
    {
        return Inertia::render('Admin/Collections/Form', [
            'collection' => [
                'id' => $collection->id,
                'category_id' => $collection->category_id,
                'name' => $collection->name,
                'slug' => $collection->slug,
                'description' => $collection->description,
                'image' => $this->normalizePublicUrl($collection->image),
                'images' => array_values(array_filter(array_map(
                    fn ($u) => $this->normalizePublicUrl(is_string($u) ? $u : null),
                    $collection->images ?? []
                ))),
                'is_active' => $collection->is_active,
                'sort_order' => $collection->sort_order,
            ],
            'categories' => Category::query()->orderBy('sort_order')->get(['id', 'name']),
            'prefillCategoryId' => null,
        ]);
    }

    public function update(Request $request, Collection $collection)
    {
        $validated = $this->validatedCollection($request);

        $category = Category::findOrFail($validated['category_id']);
        $validated['slug'] = $this->uniqueCollectionSlug($category, $validated['name'], $collection->id);
        $validated['image'] = $this->normalizePublicUrl($validated['image'] ?? null);

        $existingImages = $collection->images ?? [];
        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', $existingImages, self::UPLOAD_FOLDER);

        if ($request->hasFile('image_file')) {
            $this->deleteStoredPublicFile($collection->image);
            $validated['image'] = $this->storePublicImage($request->file('image_file'), self::UPLOAD_FOLDER);
        }

        unset($validated['image_file'], $validated['gallery_files']);

        $collection->update($validated);

        return redirect()->route('admin.collections.index', ['category_id' => $validated['category_id']])
            ->with('success', 'Collection mise à jour avec succès.');
    }

    public function destroy(Collection $collection)
    {
        if ($collection->products()->exists()) {
            return redirect()->route('admin.collections.index', ['category_id' => $collection->category_id])
                ->with('error', 'Cette collection contient encore des produits.');
        }

        $this->deleteStoredPublicFile($collection->image);
        $this->deleteManyStoredFiles($collection->images);

        $categoryId = $collection->category_id;
        $collection->delete();

        return redirect()->route('admin.collections.index', ['category_id' => $categoryId])
            ->with('success', 'Collection supprimée avec succès.');
    }

    private function validatedCollection(Request $request): array
    {
        return $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string|max:2048',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
            'image_file' => 'nullable|image|max:5120',
            'gallery_files' => 'nullable|array',
            'gallery_files.*' => 'image|max:5120',
        ]);
    }

    private function uniqueCollectionSlug(Category $category, string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($category->slug . '-' . $name);
        $slug = $base;
        $n = 0;

        while (true) {
            $q = Collection::query()->where('slug', $slug);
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
