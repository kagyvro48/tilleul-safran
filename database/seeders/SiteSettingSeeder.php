<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // General
            ['key' => 'site_name', 'value' => 'TILLEUL & SAFRAN', 'group' => 'general'],
            ['key' => 'site_tagline', 'value' => 'Thés & Bien-être', 'group' => 'general'],
            ['key' => 'site_description', 'value' => 'Découvrez notre sélection de thés premium et compléments alimentaires naturels.', 'group' => 'general'],
            ['key' => 'logo_url', 'value' => '', 'group' => 'general'],

            // Contact
            ['key' => 'contact_email', 'value' => 'contact@tilleulsafran.fr', 'group' => 'contact'],
            ['key' => 'contact_phone', 'value' => '+33 1 23 45 67 89', 'group' => 'contact'],
            ['key' => 'contact_address', 'value' => '123 Rue de la Santé, 75013 Paris', 'group' => 'contact'],

            // Social
            ['key' => 'social_facebook', 'value' => 'https://facebook.com/tilleulsafran', 'group' => 'social'],
            ['key' => 'social_instagram', 'value' => 'https://instagram.com/tilleulsafran', 'group' => 'social'],
            ['key' => 'social_twitter', 'value' => 'https://twitter.com/tilleulsafran', 'group' => 'social'],
            ['key' => 'social_tiktok', 'value' => '', 'group' => 'social'],
            ['key' => 'social_youtube', 'value' => '', 'group' => 'social'],

            // Homepage texts
            ['key' => 'home_features_title', 'value' => 'Pourquoi nous choisir', 'group' => 'homepage'],
            ['key' => 'home_feature_1_title', 'value' => '100% Naturel', 'group' => 'homepage'],
            ['key' => 'home_feature_1_text', 'value' => 'Produits bio certifiés', 'group' => 'homepage'],
            ['key' => 'home_feature_2_title', 'value' => 'Livraison Rapide', 'group' => 'homepage'],
            ['key' => 'home_feature_2_text', 'value' => 'Gratuite dès 50 $', 'group' => 'homepage'],
            ['key' => 'home_feature_3_title', 'value' => 'Qualité Premium', 'group' => 'homepage'],
            ['key' => 'home_feature_3_text', 'value' => 'Sélection rigoureuse', 'group' => 'homepage'],
            ['key' => 'home_feature_4_title', 'value' => 'Expertise', 'group' => 'homepage'],
            ['key' => 'home_feature_4_text', 'value' => 'Conseil personnalisé', 'group' => 'homepage'],
            ['key' => 'home_categories_title', 'value' => 'Explorez nos Catégories', 'group' => 'homepage'],
            ['key' => 'home_categories_subtitle', 'value' => 'Des produits soigneusement sélectionnés pour votre bien-être', 'group' => 'homepage'],
            ['key' => 'home_products_title', 'value' => 'Produits Phares', 'group' => 'homepage'],
            ['key' => 'home_products_subtitle', 'value' => 'Nos meilleures ventes du moment', 'group' => 'homepage'],
            ['key' => 'home_newsletter_title', 'value' => 'Newsletter', 'group' => 'homepage'],
            ['key' => 'home_newsletter_text', 'value' => 'Inscrivez-vous pour recevoir nos offres exclusives et conseils bien-être', 'group' => 'homepage'],

            // Thème vitrine (header / footer / accent)
            ['key' => 'theme_header_bg', 'value' => '#ffffff', 'group' => 'theme'],
            ['key' => 'theme_header_text', 'value' => '#374151', 'group' => 'theme'],
            ['key' => 'theme_header_border', 'value' => '#f3f4f6', 'group' => 'theme'],
            ['key' => 'theme_accent', 'value' => '#059669', 'group' => 'theme'],
            ['key' => 'theme_accent_hover', 'value' => '#047857', 'group' => 'theme'],
            ['key' => 'theme_footer_bg', 'value' => '#111827', 'group' => 'theme'],
            ['key' => 'theme_footer_text', 'value' => '#d1d5db', 'group' => 'theme'],
            ['key' => 'theme_footer_heading', 'value' => '#ffffff', 'group' => 'theme'],
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(
                ['key' => $setting['key']],
                $setting
            );
        }
    }
}
