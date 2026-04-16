<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresPublicUploads;
use App\Http\Controllers\Controller;
use App\Models\Slide;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SlideController extends Controller
{
    use StoresPublicUploads;

    public function index()
    {
        $slides = Slide::orderBy('sort_order')->get()->map(fn ($slide) => [
            'id' => $slide->id,
            'title' => $slide->title,
            'subtitle' => $slide->subtitle,
            'description' => $slide->description,
            'image' => $slide->image,
            'button_text' => $slide->button_text,
            'button_link' => $slide->button_link,
            'badge_text' => $slide->badge_text,
            'bg_gradient' => $slide->bg_gradient,
            'is_active' => $slide->is_active,
            'sort_order' => $slide->sort_order,
        ]);

        return Inertia::render('Admin/Slides/Index', [
            'slides' => $slides,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Slides/Form', [
            'slide' => null,
            'galleryImages' => $this->slideGalleryUrls(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string|max:2048',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'badge_text' => 'nullable|string|max:255',
            'bg_gradient' => 'nullable|string|max:255',
            'is_active' => 'nullable|in:0,1,true,false',
            'sort_order' => 'integer|min:0',
        ]);
        $request->validate([
            'image_upload' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $validated['is_active'] = filter_var($request->input('is_active', false), FILTER_VALIDATE_BOOLEAN);

        $image = trim($validated['image'] ?? '');
        if ($request->hasFile('image_upload')) {
            $image = $this->storePublicImage($request->file('image_upload'), 'slides');
        }

        if ($image === '') {
            return back()->withErrors(['image' => 'Ajoutez une image : URL, fichier ou choix dans la galerie.'])->withInput();
        }

        $validated['image'] = $image;

        Slide::create($validated);

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide créé avec succès.');
    }

    public function edit(Slide $slide)
    {
        return Inertia::render('Admin/Slides/Form', [
            'slide' => [
                'id' => $slide->id,
                'title' => $slide->title,
                'subtitle' => $slide->subtitle,
                'description' => $slide->description,
                'image' => $slide->image,
                'button_text' => $slide->button_text,
                'button_link' => $slide->button_link,
                'badge_text' => $slide->badge_text,
                'bg_gradient' => $slide->bg_gradient,
                'is_active' => $slide->is_active,
                'sort_order' => $slide->sort_order,
            ],
            'galleryImages' => $this->slideGalleryUrls(),
        ]);
    }

    public function update(Request $request, Slide $slide)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string|max:2048',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'badge_text' => 'nullable|string|max:255',
            'bg_gradient' => 'nullable|string|max:255',
            'is_active' => 'nullable|in:0,1,true,false',
            'sort_order' => 'integer|min:0',
        ]);
        $request->validate([
            'image_upload' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $validated['is_active'] = filter_var($request->input('is_active', false), FILTER_VALIDATE_BOOLEAN);

        $image = trim($validated['image'] ?? '');

        if ($request->hasFile('image_upload')) {
            $this->deleteStoredPublicFile($slide->image);
            $image = $this->storePublicImage($request->file('image_upload'), 'slides');
        } elseif ($image === '') {
            $image = $slide->image;
        }

        if ($image === '' || $image === null) {
            return back()->withErrors(['image' => 'Ajoutez une image : URL, fichier ou choix dans la galerie.'])->withInput();
        }

        $validated['image'] = $image;

        $slide->update($validated);

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide mis à jour avec succès.');
    }

    public function destroy(Slide $slide)
    {
        $this->deleteStoredPublicFile($slide->image);
        $slide->delete();

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide supprimé avec succès.');
    }

    /**
     * @return list<string>
     */
    protected function slideGalleryUrls(): array
    {
        $disk = Storage::disk('public');
        if (! $disk->exists('slides')) {
            return [];
        }

        return collect($disk->allFiles('slides'))
            ->filter(fn (string $path) => (bool) preg_match('/\.(jpe?g|png|gif|webp)$/i', $path))
            ->sort()
            ->values()
            ->map(fn (string $path) => $disk->url($path))
            ->all();
    }
}
