<?php

namespace App\Http\Middleware;

use App\Models\Category;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'shopNav' => str_starts_with($request->path(), 'admin')
                ? []
                : Category::query()
                    ->where('is_active', true)
                    ->with(['collections' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
                    ->orderBy('sort_order')
                    ->get()
                    ->map(fn (Category $c) => [
                        'id' => (string) $c->id,
                        'name' => $c->name,
                        'slug' => $c->slug,
                        'collections' => $c->collections->map(fn ($col) => [
                            'id' => (string) $col->id,
                            'name' => $col->name,
                            'slug' => $col->slug,
                        ])->values()->all(),
                    ])
                    ->values()
                    ->all(),
            'theme' => str_starts_with($request->path(), 'admin')
                ? null
                : $this->resolveTheme(),
            'branding' => str_starts_with($request->path(), 'admin')
                ? null
                : $this->resolveBranding(),
        ];
    }

    /**
     * @return array{logoUrl: string|null, siteName: string, siteTagline: string}
     */
    protected function resolveBranding(): array
    {
        $logo = SiteSetting::get('logo_url', '');

        return [
            'logoUrl' => is_string($logo) && $logo !== '' ? $logo : null,
            'siteName' => (string) (SiteSetting::get('site_name') ?: 'TILLEUL & SAFRAN'),
            'siteTagline' => (string) (SiteSetting::get('site_tagline') ?: 'Thés & Bien-être'),
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function resolveTheme(): array
    {
        $g = SiteSetting::getGroup('theme');

        return [
            'headerBg' => $this->themeColor($g, 'theme_header_bg', '#ffffff'),
            'headerText' => $this->themeColor($g, 'theme_header_text', '#374151'),
            'headerBorder' => $this->themeColor($g, 'theme_header_border', '#f3f4f6'),
            'accent' => $this->themeColor($g, 'theme_accent', '#059669'),
            'accentHover' => $this->themeColor($g, 'theme_accent_hover', '#047857'),
            'footerBg' => $this->themeColor($g, 'theme_footer_bg', '#111827'),
            'footerText' => $this->themeColor($g, 'theme_footer_text', '#d1d5db'),
            'footerHeading' => $this->themeColor($g, 'theme_footer_heading', '#ffffff'),
        ];
    }

    /**
     * @param  array<string, string>  $group
     */
    protected function themeColor(array $group, string $key, string $default): string
    {
        $v = $group[$key] ?? '';
        if ($v === '' || ! is_string($v)) {
            return $default;
        }

        return preg_match('/^#[0-9A-Fa-f]{6}$/', $v) ? $v : $default;
    }
}
