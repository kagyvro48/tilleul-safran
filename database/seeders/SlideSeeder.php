<?php

namespace Database\Seeders;

use App\Models\Slide;
use Illuminate\Database\Seeder;

class SlideSeeder extends Seeder
{
    public function run(): void
    {
        $slides = [
            [
                'title' => 'Thés d\'Exception & Bien-être Naturel',
                'subtitle' => 'Nouveauté : Collection Automne',
                'description' => 'Découvrez notre sélection de thés premium et compléments alimentaires soigneusement choisis pour votre bien-être quotidien.',
                'image' => 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800',
                'button_text' => 'Découvrir nos produits',
                'button_link' => '/produits',
                'badge_text' => 'Nouveauté : Collection Automne',
                'bg_gradient' => 'from-emerald-50 via-white to-amber-50',
                'sort_order' => 1,
            ],
            [
                'title' => 'Compléments Alimentaires Naturels',
                'subtitle' => 'Renforcez votre immunité',
                'description' => 'Oméga-3, vitamines, probiotiques... Des compléments 100% naturels pour booster votre santé au quotidien.',
                'image' => 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=800',
                'button_text' => 'Voir les compléments',
                'button_link' => '/produits?categorie=complements-alimentaires',
                'badge_text' => 'Santé & Vitalité',
                'bg_gradient' => 'from-amber-50 via-white to-emerald-50',
                'sort_order' => 2,
            ],
            [
                'title' => 'Infusions & Tisanes Relaxantes',
                'subtitle' => 'Offre spéciale -20%',
                'description' => 'Camomille, verveine, tilleul... Nos infusions artisanales pour des moments de détente absolue.',
                'image' => 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800',
                'button_text' => 'Découvrir les infusions',
                'button_link' => '/produits?categorie=tisanes-infusions',
                'badge_text' => 'Promo : -20% cette semaine',
                'bg_gradient' => 'from-purple-50 via-white to-pink-50',
                'sort_order' => 3,
            ],
        ];

        foreach ($slides as $slide) {
            Slide::updateOrCreate(
                ['title' => $slide['title']],
                $slide
            );
        }
    }
}
