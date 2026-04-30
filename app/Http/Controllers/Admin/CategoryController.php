<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresPublicUploads;
use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CategoryController extends Controller
{
    use StoresPublicUploads;

    private const UPLOAD_FOLDER = 'category-types';

    public function index()
    {
        $types = Category::query()
            ->with([
                'collections' => fn ($q) => $q->withCount('products')->orderBy('sort_order'),
            ])
            ->withCount(['collections', 'products'])
            ->orderBy('sort_order')
            ->get();

        $tree = $types->map(fn (Category $type) => [
            'id' => $type->id,
            'name' => $type->name,
            'slug' => $type->slug,
            'description' => $type->description,
            'image' => $this->normalizePublicUrl($type->image),
            'images' => array_values(array_filter(array_map(
                fn ($u) => $this->normalizePublicUrl(is_string($u) ? $u : null),
                $type->images ?? []
            ))),
            'is_active' => $type->is_active,
            'sort_order' => $type->sort_order,
            'collections_count' => $type->collections_count,
            'products_count' => $type->products_count,
            'collections' => $type->collections->map(fn ($col) => [
                'id' => $col->id,
                'name' => $col->name,
                'slug' => $col->slug,
                'products_count' => $col->products_count,
            ]),
        ]);

        return Inertia::render('Admin/Categories/Index', [
            'types' => $tree,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Categories/Form', [
            'category' => null,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validatedCategory($request);

        $validated['slug'] = $this->uniqueCategorySlug($validated['name']);
        $validated['image'] = $this->normalizePublicUrl($validated['image'] ?? null);
        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', [], self::UPLOAD_FOLDER);

        if ($request->hasFile('image_file')) {
            $validated['image'] = $this->storePublicImage($request->file('image_file'), self::UPLOAD_FOLDER);
        }

        unset($validated['image_file'], $validated['gallery_files']);

        Category::create($validated);

        return redirect()->route('admin.categories.index')
            ->with('success', 'Catégorie créée avec succès.');
    }

    public function edit(Category $category)
    {
        return Inertia::render('Admin/Categories/Form', [
            'category' => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'description' => $category->description,
                'image' => $this->normalizePublicUrl($category->image),
                'images' => array_values(array_filter(array_map(
                    fn ($u) => $this->normalizePublicUrl(is_string($u) ? $u : null),
                    $category->images ?? []
                ))),
                'is_active' => $category->is_active,
                'sort_order' => $category->sort_order,
            ],
        ]);
    }

    public function update(Request $request, Category $category)
    {
        $validated = $this->validatedCategory($request);

        $validated['slug'] = $this->uniqueCategorySlug($validated['name'], $category->id);
        $validated['image'] = $this->normalizePublicUrl($validated['image'] ?? null);

        $existingImages = $category->images ?? [];
        $validated['images'] = $this->mergeGalleryFiles($request, 'gallery_files', $existingImages, self::UPLOAD_FOLDER);

        if ($request->hasFile('image_file')) {
            $this->deleteStoredPublicFile($category->image);
            $validated['image'] = $this->storePublicImage($request->file('image_file'), self::UPLOAD_FOLDER);
        }

        unset($validated['image_file'], $validated['gallery_files']);

        $category->update($validated);

        return redirect()->route('admin.categories.index')
            ->with('success', 'Catégorie mise à jour avec succès.');
    }

    public function destroy(Category $category)
    {
        if ($category->collections()->exists()) {
            return redirect()->route('admin.categories.index')
                ->with('error', 'Supprimez d’abord toutes les collections de cette catégorie.');
        }

        $this->deleteStoredPublicFile($category->image);
        $this->deleteManyStoredFiles($category->images);

        $category->delete();

        return redirect()->route('admin.categories.index')
            ->with('success', 'Catégorie supprimée avec succès.');
    }

    private function validatedCategory(Request $request): array
    {
        return $request->validate([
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

    private function uniqueCategorySlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $n = 0;

        while (true) {
            $q = Category::query()->where('slug', $slug);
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
