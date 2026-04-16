import { Link, router } from '@inertiajs/react';
import { Plus, Edit, Trash2, Image, GripVertical } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface Slide {
  id: number;
  title: string;
  subtitle: string | null;
  description: string | null;
  image: string;
  button_text: string | null;
  button_link: string | null;
  badge_text: string | null;
  bg_gradient: string;
  is_active: boolean;
  sort_order: number;
}

interface Props {
  slides: Slide[];
}

function SlidesIndex({ slides }: Props) {
  const handleDelete = (id: number, title: string) => {
    if (confirm(`Supprimer le slide "${title}" ?`)) {
      router.delete(`/admin/slides/${id}`);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Slides d'accueil</h1>
          <p className="text-sm text-gray-500">Gérez le carrousel de la page d'accueil</p>
        </div>
        <Link
          href="/admin/slides/creer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau slide
        </Link>
      </div>

      {slides.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center">
          <Image className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">Aucun slide pour le moment</p>
          <Link
            href="/admin/slides/creer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700"
          >
            <Plus className="w-4 h-4" />
            Créer le premier slide
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {slides.map((slide) => (
            <div key={slide.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {/* Image preview */}
                <div className="sm:w-48 md:w-56 lg:w-64 flex-shrink-0">
                  <div className="aspect-video sm:aspect-auto sm:h-full overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 sm:p-5 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 truncate">{slide.title}</h3>
                        <span className="text-xs text-gray-400 flex-shrink-0">Ordre: {slide.sort_order}</span>
                      </div>
                      {slide.subtitle && (
                        <p className="text-sm text-gray-500 mt-0.5">{slide.subtitle}</p>
                      )}
                    </div>
                    <div className="flex-shrink-0">
                      {slide.is_active ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">Actif</span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">Inactif</span>
                      )}
                    </div>
                  </div>

                  {slide.description && (
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{slide.description}</p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-3">
                    {slide.badge_text && (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">{slide.badge_text}</span>
                    )}
                    {slide.button_text && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                        Bouton: {slide.button_text}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/slides/${slide.id}/modifier`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      Modifier
                    </Link>
                    <button
                      onClick={() => handleDelete(slide.id, slide.title)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

SlidesIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default SlidesIndex;
