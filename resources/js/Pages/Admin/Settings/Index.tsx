import { useRef, useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Save, Globe, Phone, Share2, Home, Palette, ImageIcon, Link2, Upload, Images } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface Props {
  settings: {
    general: Record<string, string>;
    contact: Record<string, string>;
    social: Record<string, string>;
    homepage: Record<string, string>;
    theme: Record<string, string>;
  };
  logoGallery?: string[];
}

const THEME_COLOR_FALLBACK: Record<string, string> = {
  theme_header_bg: '#ffffff',
  theme_header_text: '#374151',
  theme_header_border: '#f3f4f6',
  theme_accent: '#059669',
  theme_accent_hover: '#047857',
  theme_footer_bg: '#111827',
  theme_footer_text: '#d1d5db',
  theme_footer_heading: '#ffffff',
};

function SettingsIndex({ settings, logoGallery = [] }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileObjectUrl, setFileObjectUrl] = useState<string | null>(null);

  const { data, setData, put, processing, errors } = useForm({
    settings: [
      // General
      { key: 'site_name', value: settings.general.site_name || '', group: 'general' },
      { key: 'site_tagline', value: settings.general.site_tagline || '', group: 'general' },
      { key: 'site_description', value: settings.general.site_description || '', group: 'general' },
      { key: 'logo_url', value: settings.general.logo_url || '', group: 'general' },
      // Contact
      { key: 'contact_email', value: settings.contact.contact_email || '', group: 'contact' },
      { key: 'contact_phone', value: settings.contact.contact_phone || '', group: 'contact' },
      { key: 'contact_address', value: settings.contact.contact_address || '', group: 'contact' },
      // Social
      { key: 'social_facebook', value: settings.social.social_facebook || '', group: 'social' },
      { key: 'social_instagram', value: settings.social.social_instagram || '', group: 'social' },
      { key: 'social_twitter', value: settings.social.social_twitter || '', group: 'social' },
      { key: 'social_tiktok', value: settings.social.social_tiktok || '', group: 'social' },
      { key: 'social_youtube', value: settings.social.social_youtube || '', group: 'social' },
      // Homepage
      { key: 'home_features_title', value: settings.homepage.home_features_title || '', group: 'homepage' },
      { key: 'home_feature_1_title', value: settings.homepage.home_feature_1_title || '', group: 'homepage' },
      { key: 'home_feature_1_text', value: settings.homepage.home_feature_1_text || '', group: 'homepage' },
      { key: 'home_feature_2_title', value: settings.homepage.home_feature_2_title || '', group: 'homepage' },
      { key: 'home_feature_2_text', value: settings.homepage.home_feature_2_text || '', group: 'homepage' },
      { key: 'home_feature_3_title', value: settings.homepage.home_feature_3_title || '', group: 'homepage' },
      { key: 'home_feature_3_text', value: settings.homepage.home_feature_3_text || '', group: 'homepage' },
      { key: 'home_feature_4_title', value: settings.homepage.home_feature_4_title || '', group: 'homepage' },
      { key: 'home_feature_4_text', value: settings.homepage.home_feature_4_text || '', group: 'homepage' },
      { key: 'home_categories_title', value: settings.homepage.home_categories_title || '', group: 'homepage' },
      { key: 'home_categories_subtitle', value: settings.homepage.home_categories_subtitle || '', group: 'homepage' },
      { key: 'home_products_title', value: settings.homepage.home_products_title || '', group: 'homepage' },
      { key: 'home_products_subtitle', value: settings.homepage.home_products_subtitle || '', group: 'homepage' },
      { key: 'home_newsletter_title', value: settings.homepage.home_newsletter_title || '', group: 'homepage' },
      { key: 'home_newsletter_text', value: settings.homepage.home_newsletter_text || '', group: 'homepage' },
      // Thème vitrine
      { key: 'theme_header_bg', value: settings.theme.theme_header_bg || '#ffffff', group: 'theme' },
      { key: 'theme_header_text', value: settings.theme.theme_header_text || '#374151', group: 'theme' },
      { key: 'theme_header_border', value: settings.theme.theme_header_border || '#f3f4f6', group: 'theme' },
      { key: 'theme_accent', value: settings.theme.theme_accent || '#059669', group: 'theme' },
      { key: 'theme_accent_hover', value: settings.theme.theme_accent_hover || '#047857', group: 'theme' },
      { key: 'theme_footer_bg', value: settings.theme.theme_footer_bg || '#111827', group: 'theme' },
      { key: 'theme_footer_text', value: settings.theme.theme_footer_text || '#d1d5db', group: 'theme' },
      { key: 'theme_footer_heading', value: settings.theme.theme_footer_heading || '#ffffff', group: 'theme' },
    ],
    logo_upload: null as File | null,
  });

  useEffect(() => {
    if (!data.logo_upload) {
      setFileObjectUrl(null);
      return;
    }
    const u = URL.createObjectURL(data.logo_upload);
    setFileObjectUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [data.logo_upload]);

  const updateSetting = (key: string, value: string) => {
    setData('settings', data.settings.map((s) => (s.key === key ? { ...s, value } : s)));
  };

  const getValue = (key: string) => data.settings.find((s) => s.key === key)?.value || '';

  const pickLogoFromGallery = (url: string) => {
    updateSetting('logo_url', url);
    setData('logo_upload', null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hadLogoFile = data.logo_upload != null;
    put('/admin/parametres', {
      forceFormData: hadLogoFile,
      preserveState: !hadLogoFile,
      onSuccess: () => {
        setData('logo_upload', null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      },
    });
  };

  const logoPreviewSrc = fileObjectUrl || getValue('logo_url');

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Paramètres du site</h1>
          <p className="text-sm text-gray-500">Gérez le logo, les réseaux sociaux et les textes</p>
        </div>
        <button
          type="submit"
          disabled={processing}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          <Save className="w-4 h-4" />
          {processing ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>

      {/* General */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b">
          <Globe className="w-5 h-5 text-gray-400" />
          <h2 className="font-bold text-gray-900">Général</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du site</label>
            <input
              type="text"
              value={getValue('site_name')}
              onChange={(e) => updateSetting('site_name', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slogan</label>
            <input
              type="text"
              value={getValue('site_tagline')}
              onChange={(e) => updateSetting('site_tagline', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description du site</label>
            <textarea
              value={getValue('site_description')}
              onChange={(e) => updateSetting('site_description', e.target.value)}
              rows={2}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            />
          </div>
          <div className="sm:col-span-2 border border-gray-200 rounded-xl p-4 space-y-3 bg-gray-50/50">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <ImageIcon className="w-4 h-4 text-emerald-600" />
              Logo vitrine (header & footer)
            </div>
            <p className="text-xs text-gray-500">
              URL externe, envoi d’un fichier (dossier <code className="text-[11px] bg-white px-1 rounded border">storage/app/public/branding</code>) ou choix dans la galerie. Laisser vide pour le logo feuille par défaut.
            </p>
            {logoPreviewSrc && (
              <div className="rounded-lg overflow-hidden border border-gray-200 bg-white max-w-xs">
                <img src={logoPreviewSrc} alt="" className="w-full h-24 object-contain p-2" />
              </div>
            )}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <Link2 className="w-4 h-4 opacity-60" />
                URL du logo
              </label>
              <input
                type="url"
                value={getValue('logo_url')}
                onChange={(e) => {
                  updateSetting('logo_url', e.target.value);
                  setData('logo_upload', null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                placeholder="https://… ou vide"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <Upload className="w-4 h-4 opacity-60" />
                Envoyer une image
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                onChange={(e) => setData('logo_upload', e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-emerald-50 file:text-emerald-800 hover:file:bg-emerald-100"
              />
              {errors.logo_upload && <p className="text-xs text-red-500 mt-1">{errors.logo_upload}</p>}
            </div>
            {logoGallery.length > 0 && (
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Images className="w-4 h-4 opacity-60" />
                  Galerie (fichiers déjà dans branding)
                </label>
                <div className="max-h-40 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2">
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {logoGallery.map((url) => {
                      const selected = getValue('logo_url') === url && !data.logo_upload;
                      return (
                        <button
                          key={url}
                          type="button"
                          onClick={() => pickLogoFromGallery(url)}
                          className={`relative aspect-square rounded-md overflow-hidden border-2 transition-all ${
                            selected ? 'border-emerald-600 ring-2 ring-emerald-200' : 'border-transparent hover:border-gray-300'
                          }`}
                        >
                          <img src={url} alt="" className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apparence (header / footer) */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b">
          <Palette className="w-5 h-5 text-gray-400" />
          <h2 className="font-bold text-gray-900">Apparence</h2>
        </div>
        <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
          Couleurs de la vitrine : en-tête, liens d’accent et pied de page. Format hexadécimal (#RRVVAA), ex.{' '}
          <code className="text-xs bg-white px-1 rounded border">#059669</code>.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { key: 'theme_header_bg', label: 'Fond du header' },
            { key: 'theme_header_text', label: 'Texte du header' },
            { key: 'theme_header_border', label: 'Bordure sous le header' },
            { key: 'theme_accent', label: 'Couleur d’accent (boutons, survols)' },
            { key: 'theme_accent_hover', label: 'Accent au survol (dégradé logo)' },
            { key: 'theme_footer_bg', label: 'Fond du footer' },
            { key: 'theme_footer_text', label: 'Texte du footer' },
            { key: 'theme_footer_heading', label: 'Titres du footer' },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={
                    /^#[0-9A-Fa-f]{6}$/.test(getValue(field.key))
                      ? getValue(field.key)
                      : THEME_COLOR_FALLBACK[field.key] ?? '#888888'
                  }
                  onChange={(e) => updateSetting(field.key, e.target.value)}
                  className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer shrink-0"
                  title={field.label}
                />
                <input
                  type="text"
                  value={getValue(field.key)}
                  onChange={(e) => updateSetting(field.key, e.target.value)}
                  placeholder="#000000"
                  className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b">
          <Phone className="w-5 h-5 text-gray-400" />
          <h2 className="font-bold text-gray-900">Contact</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={getValue('contact_email')}
              onChange={(e) => updateSetting('contact_email', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              type="text"
              value={getValue('contact_phone')}
              onChange={(e) => updateSetting('contact_phone', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
            <input
              type="text"
              value={getValue('contact_address')}
              onChange={(e) => updateSetting('contact_address', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Social */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b">
          <Share2 className="w-5 h-5 text-gray-400" />
          <h2 className="font-bold text-gray-900">Réseaux sociaux</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { key: 'social_facebook', label: 'Facebook' },
            { key: 'social_instagram', label: 'Instagram' },
            { key: 'social_twitter', label: 'Twitter / X' },
            { key: 'social_tiktok', label: 'TikTok' },
            { key: 'social_youtube', label: 'YouTube' },
          ].map((social) => (
            <div key={social.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{social.label}</label>
              <input
                type="text"
                value={getValue(social.key)}
                onChange={(e) => updateSetting(social.key, e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Homepage Texts */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b">
          <Home className="w-5 h-5 text-gray-400" />
          <h2 className="font-bold text-gray-900">Textes de la page d'accueil</h2>
        </div>

        <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
          Modifiez les titres et descriptions affichés sur la page d'accueil.
        </p>

        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Section « Avantages »</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-gray-50 rounded-lg p-3 space-y-2">
                  <input
                    type="text"
                    value={getValue(`home_feature_${n}_title`)}
                    onChange={(e) => updateSetting(`home_feature_${n}_title`, e.target.value)}
                    placeholder={`Titre avantage ${n}`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={getValue(`home_feature_${n}_text`)}
                    onChange={(e) => updateSetting(`home_feature_${n}_text`, e.target.value)}
                    placeholder={`Sous-texte avantage ${n}`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre section catégories</label>
              <input
                type="text"
                value={getValue('home_categories_title')}
                onChange={(e) => updateSetting('home_categories_title', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sous-titre section catégories</label>
              <input
                type="text"
                value={getValue('home_categories_subtitle')}
                onChange={(e) => updateSetting('home_categories_subtitle', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre section produits</label>
              <input
                type="text"
                value={getValue('home_products_title')}
                onChange={(e) => updateSetting('home_products_title', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sous-titre section produits</label>
              <input
                type="text"
                value={getValue('home_products_subtitle')}
                onChange={(e) => updateSetting('home_products_subtitle', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre newsletter</label>
              <input
                type="text"
                value={getValue('home_newsletter_title')}
                onChange={(e) => updateSetting('home_newsletter_title', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Texte newsletter</label>
              <input
                type="text"
                value={getValue('home_newsletter_text')}
                onChange={(e) => updateSetting('home_newsletter_text', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={processing}
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          <Save className="w-5 h-5" />
          {processing ? 'Enregistrement...' : 'Enregistrer tous les paramètres'}
        </button>
      </div>
    </form>
  );
}

SettingsIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default SettingsIndex;
