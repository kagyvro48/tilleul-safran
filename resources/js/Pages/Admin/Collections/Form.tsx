import { useMemo, useEffect } from 'react';
import { useForm, Link, router } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface CategoryOpt {
  id: number;
  name: string;
}

interface CollectionData {
  id?: number;
  category_id: number;
  name: string;
  slug?: string;
  description: string;
  image: string;
  images?: string[];
  is_active: boolean;
  sort_order: number;
}

interface Props {
  collection: CollectionData | null;
  categories: CategoryOpt[];
  prefillCategoryId: number | null;
}

function CollectionForm({ collection, categories, prefillCategoryId }: Props) {
  const isEditing = !!collection?.id;

  const { data, setData, processing, errors } = useForm({
    category_id:
      collection?.category_id != null
        ? String(collection.category_id)
        : prefillCategoryId != null
          ? String(prefillCategoryId)
          : '',
    name: collection?.name || '',
    description: collection?.description || '',
    image: collection?.image || '',
    is_active: collection?.is_active ?? true,
    sort_order: collection?.sort_order ?? 0,
    image_file: null as File | null,
    gallery_files: [] as File[],
  });

  useEffect(() => {
    if (!isEditing && prefillCategoryId != null && data.category_id === '') {
      setData('category_id', String(prefillCategoryId));
    }
  }, [isEditing, prefillCategoryId, data.category_id, setData]);

  const galleryPreviewUrls = useMemo(() => {
    if (!data.gallery_files?.length) return [];
    return data.gallery_files.map((f) => URL.createObjectURL(f));
  }, [data.gallery_files]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...data,
      category_id: Number(data.category_id),
      sort_order: Number(data.sort_order) || 0,
      is_active: data.is_active ? 1 : 0,
    };
    if (isEditing) {
      router.post(`/admin/collections/${collection!.id}`, { ...payload, _method: 'put' }, { forceFormData: true });
    } else {
      router.post('/admin/collections', payload, { forceFormData: true });
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={data.category_id ? `/admin/collections?category_id=${data.category_id}` : '/admin/collections'}
          className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {isEditing ? 'Modifier la collection' : 'Nouvelle collection'}
          </h1>
          <p className="text-sm text-gray-500">Rattachée à une catégorie (table categories).</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 sm:space-y-6">
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie *</label>
            <select
              value={data.category_id}
              onChange={(e) => setData('category_id', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            >
              <option value="">Choisir un type</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.category_id && <p className="text-xs text-red-500 mt-1">{errors.category_id}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la collection *</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={data.description}
              onChange={(e) => setData('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            />
          </div>

          <div className="space-y-3 border-t border-gray-100 pt-4">
            <h2 className="text-sm font-semibold text-gray-900">Images</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image principale (fichier)</label>
              <input
                type="file"
                accept="image/*"
                className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-800"
                onChange={(e) => setData('image_file', e.target.files?.[0] ?? null)}
              />
              {errors.image_file && <p className="text-xs text-red-500 mt-1">{errors.image_file}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ou URL principale</label>
              <input
                type="text"
                value={data.image}
                onChange={(e) => setData('image', e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            {data.image && (
              <div className="rounded-lg border border-gray-200 overflow-hidden max-w-xs aspect-video bg-gray-50">
                <img src={data.image} alt="" className="w-full h-full object-cover" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Galerie (fichiers)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-800"
                onChange={(e) =>
                  setData('gallery_files', e.target.files ? Array.from(e.target.files) : [])
                }
              />
              {errors['gallery_files.0'] && (
                <p className="text-xs text-red-500 mt-1">{errors['gallery_files.0']}</p>
              )}
              {galleryPreviewUrls.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {galleryPreviewUrls.map((url) => (
                    <img key={url} src={url} alt="" className="w-16 h-16 object-cover rounded border" />
                  ))}
                </div>
              )}
            </div>
            {isEditing && collection?.images && collection.images.length > 0 && (
              <div>
                <p className="text-xs text-gray-500 mb-2">Galerie enregistrée</p>
                <div className="flex flex-wrap gap-2">
                  {collection.images.map((url) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-16 h-16 rounded border overflow-hidden bg-gray-50"
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ordre de tri</label>
            <input
              type="number"
              min={0}
              value={data.sort_order}
              onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={data.is_active}
              onChange={(e) => setData('is_active', e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
            />
            <span className="text-sm text-gray-700">Collection active</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={processing}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          <Save className="w-5 h-5" />
          {processing ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer'}
        </button>
      </form>
    </div>
  );
}

CollectionForm.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default CollectionForm;
