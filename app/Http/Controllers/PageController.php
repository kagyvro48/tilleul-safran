<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\SerializesShopProducts;
use App\Models\Category;
use App\Models\Collection;
use App\Models\Product;
use App\Models\Slide;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    use SerializesShopProducts;

    public function home()
    {
        $slides = Slide::active()->get()->map(fn ($s) => [
            'id' => $s->id,
            'title' => $s->title,
            'subtitle' => $s->subtitle,
            'description' => $s->description,
            'image' => $s->image,
            'button_text' => $s->button_text,
            'button_link' => $s->button_link,
            'badge_text' => $s->badge_text,
            'bg_gradient' => $s->bg_gradient,
        ]);

        $featuredProducts = Product::query()
            ->where('is_active', true)
            ->where('is_featured', true)
            ->with(['collection.category'])
            ->limit(8)
            ->get()
            ->map(fn (Product $p) => $this->serializeProduct($p));

        if ($featuredProducts->isEmpty()) {
            $featuredProducts = Product::query()
                ->where('is_active', true)
                ->with(['collection.category'])
                ->latest()
                ->limit(4)
                ->get()
                ->map(fn (Product $p) => $this->serializeProduct($p));
        }

        $homeCategories = Category::query()
            ->where('is_active', true)
            ->withCount(['products'])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Category $c) => [
                'id' => (string) $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'description' => $c->description ?? '',
                'image' => $c->image ?? '',
                'productCount' => $c->products_count,
            ]);

        return Inertia::render('Home', [
            'slides' => $slides,
            'featuredProducts' => $featuredProducts,
            'homeCategories' => $homeCategories,
        ]);
    }

    public function products(Request $request)
    {
        $categories = Category::query()
            ->where('is_active', true)
            ->withCount(['products'])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Category $c) => [
                'id' => (string) $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'description' => $c->description ?? '',
                'image' => $c->image ?? '',
                'productCount' => $c->products_count,
            ]);

        $products = Product::query()
            ->where('is_active', true)
            ->whereHas('collection', fn ($q) => $q->where('is_active', true))
            ->whereHas('collection.category', fn ($q) => $q->where('is_active', true))
            ->with(['collection.category'])
            ->orderByDesc('is_featured')
            ->orderBy('name')
            ->get()
            ->map(fn (Product $p) => $this->serializeProduct($p));

        $maxPrice = $products->max('price');
        $maxPriceCeil = $maxPrice ? (int) ceil($maxPrice / 5) * 5 : 100;
        $priceMax = max($maxPriceCeil, 25);

        $collectionSlug = $request->query('collection');
        $categorieSlug = $request->query('categorie');
        $collectionName = null;
        if (is_string($collectionSlug) && $collectionSlug !== '') {
            $q = Collection::query()
                ->where('slug', $collectionSlug)
                ->where('is_active', true);
            if (is_string($categorieSlug) && $categorieSlug !== '') {
                $q->whereHas(
                    'category',
                    fn ($q) => $q->where('slug', $categorieSlug)->where('is_active', true)
                );
            }
            $collectionName = $q->first()?->name;
        }

        return Inertia::render('Products/Index', [
            'categories' => $categories,
            'products' => $products,
            'categorie' => $request->query('categorie'),
            'collection' => $request->query('collection'),
            'collectionName' => $collectionName,
            'priceMax' => $priceMax,
        ]);
    }

    public function productShow(string $slug)
    {
        $product = Product::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->with(['collection.category'])
            ->first();

        if ($product === null) {
            return Inertia::render('Products/Show', [
                'product' => null,
                'relatedProducts' => [],
            ]);
        }

        $relatedProducts = Product::query()
            ->where('is_active', true)
            ->where('id', '!=', $product->id)
            ->whereHas('collection', fn ($q) => $q->where('category_id', $product->collection->category_id))
            ->with(['collection.category'])
            ->inRandomOrder()
            ->limit(8)
            ->get()
            ->map(fn (Product $p) => $this->serializeProduct($p));

        return Inertia::render('Products/Show', [
            'product' => $this->serializeProduct($product),
            'relatedProducts' => $relatedProducts,
        ]);
    }

    public function checkout()
    {
        return Inertia::render('Checkout');
    }

    public function contact()
    {
        return Inertia::render('Contact');
    }

    public function login()
    {
        return Inertia::render('Auth/Login');
    }

    public function register()
    {
        return Inertia::render('Auth/Register');
    }

    public function about()
    {
        return Inertia::render('About');
    }

    public function search()
    {
        return Inertia::render('Search');
    }

    public function wishlist()
    {
        return Inertia::render('Wishlist');
    }

    public function cgv()
    {
        return Inertia::render('Legal/Cgv');
    }

    public function privacy()
    {
        return Inertia::render('Legal/Privacy');
    }

    public function mentions()
    {
        return Inertia::render('Legal/Mentions');
    }
}
