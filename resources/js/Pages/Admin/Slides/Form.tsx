import { useRef, useState, useEffect } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, ImageIcon, Link2, Upload, Images } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface SlideData {
  id?: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  button_text: string;
  button_link: string;
  badge_text: string;
  bg_gradient: string;
  is_active: boolean;
  sort_order: number;
}

interface Props {
  slide: SlideData | null;
  galleryImages?: string[];
}

const gradientOptions = [
  { value: 'from-emerald-50 via-white to-amber-50', label: 'Émeraude → Ambre' },
  { value: 'from-amber-50 via-white to-emerald-50', label: 'Ambre → Émeraude' },
  { value: 'from-purple-50 via-white to-pink-50', label: 'Violet → Rose' },
  { value: 'from-blue-50 via-white to-cyan-50', label: 'Bleu → Cyan' },
  { value: 'from-rose-50 via-white to-amber-50', label: 'Rose → Ambre' },
  { value: 'from-emerald-50 via-white to-teal-50', label: 'Émeraude → Teal' },
];

function SlideForm({ slide, galleryImages = [] }: Props) {
  const isEditing = !!slide?.id;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, setData, post, put, processing, errors, transform } = useForm({
    title: slide?.title || '',
    subtitle: slide?.subtitle || '',
    description: slide?.description || '',
    image: slide?.image || '',
    image_upload: null as File | null,
    button_text: slide?.button_text || '',
    button_link: slide?.button_link || '',
    badge_text: slide?.badge_text || '',
    bg_gradient: slide?.bg_gradient || 'from-emerald-50 via-white to-amber-50',
    is_active: slide?.is_active ?? true,
    sort_order: slide?.sort_order ?? 0,
  });

  const [fileObjectUrl, setFileObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!data.image_upload) {
      setFileObjectUrl(null);
      return;
    }
    const u = URL.createObjectURL(data.image_upload);
    setFileObjectUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [data.image_upload]);

  const previewUrl = fileObjectUrl || data.image || '';

  const selectGalleryUrl = (url: string) => {
    setData('image', url);
    setData('image_upload', null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setData('image_upload', f);
    } else {
      setData('image_upload', null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    transform((form) => ({
      ...form,
      is_active: form.is_active ? 1 : 0,
    }));
    const opts = data.image_upload ? ({ forceFormData: true } as const) : undefined;
    if (isEditing) {
      put(`/admin/slides/${slide!.id}`, opts);
    } else {
      post('/admin/slides', opts);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/slides" className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {isEditing ? 'Modifier le slide' : 'Nouveau slide'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEditing ? `Modification de "${slide!.title}"` : 'Créez un nouveau slide pour le carrousel'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Contenu du slide</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
                <input
                  type="text"
                  value={data.title}
                  onChange={(e) => setData('title', e.target.value)}
                  placeholder="Thés d'Exception & Bien-être Naturel"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sous-titre</label>
                <input
                  type="text"
                  value={data.subtitle}
                  onChange={(e) => setData('subtitle', e.target.value)}
                  placeholder="Nouveauté : Collection Automne"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  rows={3}
                  placeholder="Découvrez notre sélection de thés premium..."
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              <div className="border border-gray-200 rounded-xl p-4 space-y-4 bg-gray-50/50">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <ImageIcon className="w-4 h-4 text-emerald-600" />
                  Image du slide
                </div>
                <p className="text-xs text-gray-500">
                  Choisissez <strong>une</strong> option : lien vers une image externe, envoi d’un fichier, ou image déjà présente dans la galerie (dossier{' '}
                  <code className="text-[11px] bg-white px-1 rounded border">storage/app/public/slides</code>).
                </p>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                    <Link2 className="w-4 h-4 opacity-60" />
                    URL de l’image
                  </label>
                  <input
                    type="url"
                    value={data.image}
                    onChange={(e) => {
                      setData('image', e.target.value);
                      setData('image_upload', null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    placeholder="https://…"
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
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-emerald-50 file:text-emerald-800 hover:file:bg-emerald-100"
                  />
                  {errors.image_upload && <p className="text-xs text-red-500 mt-1">{errors.image_upload}</p>}
                </div>

                {galleryImages.length > 0 && (
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Images className="w-4 h-4 opacity-60" />
                      Galerie (images déjà uploadées)
                    </label>
                    <div className="max-h-52 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2">
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {galleryImages.map((url) => {
                          const selected = data.image === url && !data.image_upload;
                          return (
                            <button
                              key={url}
                              type="button"
                              onClick={() => selectGalleryUrl(url)}
                              className={`relative aspect-video rounded-md overflow-hidden border-2 transition-all ${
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

                {errors.image && <p className="text-xs text-red-500">{errors.image}</p>}
              </div>

              {previewUrl && (
                <div className="rounded-lg overflow-hidden border border-gray-200">
                  <img src={previewUrl} alt="Aperçu" className="w-full h-40 sm:h-48 object-cover" />
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Bouton & Badge</h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Texte du bouton</label>
                  <input
                    type="text"
                    value={data.button_text}
                    onChange={(e) => setData('button_text', e.target.value)}
                    placeholder="Découvrir nos produits"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lien du bouton</label>
                  <input
                    type="text"
                    value={data.button_link}
                    onChange={(e) => setData('button_link', e.target.value)}
                    placeholder="/produits"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Texte du badge</label>
                <input
                  type="text"
                  value={data.badge_text}
                  onChange={(e) => setData('badge_text', e.target.value)}
                  placeholder="Nouveauté : Collection Automne"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Apparence</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dégradé de fond</label>
                <select
                  value={data.bg_gradient}
                  onChange={(e) => setData('bg_gradient', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {gradientOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ordre d'affichage</label>
                <input
                  type="number"
                  min="0"
                  value={data.sort_order}
                  onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!data.is_active}
                  onChange={(e) => setData('is_active', e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-700">Slide actif</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
              <Save className="w-5 h-5" />
              {processing ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer le slide'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

SlideForm.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default SlideForm;
