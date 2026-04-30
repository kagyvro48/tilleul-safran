<?php

namespace App\Http\Controllers\Admin\Concerns;

use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

trait StoresPublicUploads
{
    protected function storePublicImage(UploadedFile $file, string $folder): string
    {
        $path = $file->store($folder, 'public');

        // IMPORTANT: store relative URLs so they work across environments
        // even if filesystem 'url' config (APP_URL) is stale/cached.
        return '/storage/' . ltrim($path, '/');
    }

    /**
     * @param  list<string>  $existing
     * @return list<string>
     */
    protected function mergeGalleryFiles(Request $request, string $inputKey, array $existing, string $folder): array
    {
        $urls = $existing;

        if (! $request->hasFile($inputKey)) {
            return $urls;
        }

        foreach ((array) $request->file($inputKey) as $file) {
            if ($file === null) {
                continue;
            }
            $urls[] = $this->storePublicImage($file, $folder);
        }

        return array_values($urls);
    }

    protected function deleteStoredPublicFile(?string $url): void
    {
        if ($url === null || $url === '') {
            return;
        }

        $url = $this->normalizePublicUrl($url);

        if (! preg_match('#^/storage/(.+)$#', $url, $m)) {
            return;
        }

        Storage::disk('public')->delete(urldecode($m[1]));
    }

    /**
     * @param  list<string>|null  $urls
     */
    protected function deleteManyStoredFiles(?array $urls): void
    {
        foreach ($urls ?? [] as $url) {
            $this->deleteStoredPublicFile($url);
        }
    }

    /**
     * Normalize a stored asset URL.
     * - If it's a full URL pointing to /storage/..., keep only the /storage/... part.
     * - Otherwise return as-is.
     */
    protected function normalizePublicUrl(?string $url): ?string
    {
        if ($url === null) {
            return null;
        }
        $u = trim($url);
        if ($u === '') {
            return '';
        }
        $pos = stripos($u, '/storage/');
        if ($pos !== false) {
            return substr($u, $pos);
        }
        return $u;
    }
}
