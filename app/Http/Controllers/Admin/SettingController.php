<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresPublicUploads;
use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    use StoresPublicUploads;

    private const BRANDING_FOLDER = 'branding';

    public function index()
    {
        return Inertia::render('Admin/Settings/Index', [
            'settings' => [
                'general' => SiteSetting::getGroup('general'),
                'contact' => SiteSetting::getGroup('contact'),
                'social' => SiteSetting::getGroup('social'),
                'homepage' => SiteSetting::getGroup('homepage'),
                'theme' => SiteSetting::getGroup('theme'),
            ],
            'logoGallery' => $this->brandingGalleryUrls(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'logo_upload' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'settings' => 'required|array',
            'settings.*.key' => 'required|string',
            'settings.*.value' => 'nullable|string',
            'settings.*.group' => 'required|string',
        ]);

        $newLogoUrl = null;
        if ($request->hasFile('logo_upload')) {
            $old = SiteSetting::get('logo_url');
            $this->deleteStoredPublicFile(is_string($old) ? $old : null);
            $newLogoUrl = $this->storePublicImage($request->file('logo_upload'), self::BRANDING_FOLDER);
        }

        foreach ($validated['settings'] as $setting) {
            if ($setting['key'] === 'logo_url' && $newLogoUrl !== null) {
                continue;
            }
            SiteSetting::set($setting['key'], $setting['value'] ?? '', $setting['group']);
        }

        if ($newLogoUrl !== null) {
            SiteSetting::set('logo_url', $newLogoUrl, 'general');
        }

        return redirect()->back()->with('success', 'Paramètres mis à jour avec succès.');
    }

    /**
     * @return list<string>
     */
    protected function brandingGalleryUrls(): array
    {
        $disk = Storage::disk('public');
        if (! $disk->exists(self::BRANDING_FOLDER)) {
            return [];
        }

        return collect($disk->allFiles(self::BRANDING_FOLDER))
            ->filter(fn (string $path) => (bool) preg_match('/\.(jpe?g|png|gif|webp)$/i', $path))
            ->sort()
            ->values()
            ->map(fn (string $path) => $disk->url($path))
            ->all();
    }
}
