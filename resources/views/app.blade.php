<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>TILLEUL & SAFRAN - Thés Premium & Compléments Alimentaires</title>
        <meta name="description" content="Découvrez notre sélection de thés premium et compléments alimentaires naturels. Qualité supérieure, bio et bien-être.">
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>
