import React, { useEffect, useState } from 'react';
import { X, Compass, Clock, Ticket, Utensils, BookOpen, MapPin, ChefHat } from 'lucide-react';
import { CulinaryItem, DestinationItem } from '../data/quangNamData';
import { LandmarkViewer3D } from './LandmarkViewer3D';
import { CulinaryIllustration, ImageWithFallback } from './CulturalIllustrations';

export type ModalState =
  | { type: 'destination'; data: DestinationItem; pairedDish?: CulinaryItem }
  | { type: 'culinary'; data: CulinaryItem }
  | null;

interface DetailModalProps {
  modal: ModalState;
  onClose: () => void;
  onSwitchToDish?: (dishId: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  modal,
  onClose,
  onSwitchToDish,
}) => {
  const [destTab, setDestTab] = useState<'history' | 'tips' | 'food'>('history');
  const [foodTab, setFoodTab] = useState<'flavor' | 'recipe' | 'spots'>('flavor');

  useEffect(() => {
    setDestTab('history');
    setFoodTab('flavor');
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] text-stone-900 rounded-2xl border border-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#FAF9F6] border-b border-stone-200">
          <div className="min-w-0">
            {modal.type === 'destination' ? (
              <>
                <div className="text-xs font-medium text-amber-800 flex items-center gap-2">
                  <span>{modal.data.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{modal.data.category}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 truncate">
                  {modal.data.name}
                </h3>
              </>
            ) : (
              <>
                <div className="text-xs font-medium text-amber-800 flex items-center gap-2">
                  <span>Đặc sản {modal.data.origin}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{modal.data.priceRange}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 truncate">
                  {modal.data.name}
                </h3>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-200/70 transition-colors shrink-0"
            aria-label="Đóng cửa sổ chi tiết"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {modal.type === 'destination' ? (
          <div className="p-5 sm:p-7 space-y-6">
            {/* Interactive 3D Landmark Viewer */}
            <LandmarkViewer3D
              landmarkId={modal.data.id}
              title={modal.data.model3DTitle}
              caption={modal.data.model3DCaption}
            />

            {/* Quick Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-stone-100/90 p-4 rounded-xl border border-stone-200/80 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-stone-500">Thời điểm lý tưởng</div>
                  <div className="font-medium text-stone-900">{modal.data.bestTime}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Ticket className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-stone-500">Chi phí tham khảo</div>
                  <div className="font-medium text-stone-900 tabular-nums">{modal.data.ticketNote}</div>
                </div>
              </div>
            </div>

            {/* Interactive Detail Tabs */}
            <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setDestTab('history')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  destTab === 'history'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Lịch sử & Văn hóa</span>
              </button>
              <button
                type="button"
                onClick={() => setDestTab('tips')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  destTab === 'tips'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>Mẹo du lịch</span>
              </button>
              <button
                type="button"
                onClick={() => setDestTab('food')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  destTab === 'food'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>Đặc sản nên thử</span>
              </button>
            </div>

            {destTab === 'history' && (
              <div className="space-y-4">
                <p className="text-stone-700 leading-relaxed font-medium">
                  {modal.data.architectureHighlight}
                </p>
                <div className="space-y-3 border-t border-stone-200 pt-4">
                  {modal.data.historyAndCulture.map((paragraph, i) => (
                    <p key={i} className="text-stone-600 text-sm sm:text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {destTab === 'tips' && (
              <ul className="space-y-3">
                {modal.data.travelTips.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-stone-200 text-sm sm:text-base text-stone-700"
                  >
                    <span className="font-mono text-xs font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            )}

            {destTab === 'food' && modal.pairedDish && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-white p-4 sm:p-5 rounded-xl border border-stone-200">
                <div className="md:col-span-5 aspect-[4/3] rounded-lg overflow-hidden">
                  {modal.pairedDish.image ? (
                    <ImageWithFallback
                      src={modal.pairedDish.image}
                      alt={modal.pairedDish.name}
                      fallbackTitle={modal.pairedDish.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <CulinaryIllustration
                      type={modal.pairedDish.illustrationKey || 'com-ga'}
                      className="w-full h-full"
                    />
                  )}
                </div>
                <div className="md:col-span-7 space-y-3">
                  <div className="text-xs text-stone-500">
                    Món ngon gắn liền với {modal.data.name}
                  </div>
                  <h4 className="font-display text-xl font-bold text-stone-900">
                    {modal.pairedDish.name}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {modal.pairedDish.flavorProfile}
                  </p>
                  {onSwitchToDish && (
                    <button
                      type="button"
                      onClick={() => onSwitchToDish(modal.pairedDish!.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-sm font-medium transition-colors"
                    >
                      <ChefHat className="w-4 h-4" />
                      <span>Xem công thức & cách thưởng thức</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Culinary Detail Mode */
          <div className="p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto rounded-xl overflow-hidden border border-stone-200">
                {modal.data.image ? (
                  <ImageWithFallback
                    src={modal.data.image}
                    alt={modal.data.name}
                    fallbackTitle={modal.data.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CulinaryIllustration
                    type={modal.data.illustrationKey || 'com-ga'}
                    className="w-full h-full"
                  />
                )}
              </div>

              <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-teal-800">Mô tả hương vị</div>
                  <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
                    {modal.data.flavorProfile}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-sm text-stone-700">
                  <span className="font-semibold text-amber-900">Bí quyết địa phương: </span>
                  {modal.data.culinaryTip}
                </div>
              </div>
            </div>

            {/* Food Tabs */}
            <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setFoodTab('flavor')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  foodTab === 'flavor'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Cách thưởng thức
              </button>
              <button
                type="button"
                onClick={() => setFoodTab('recipe')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  foodTab === 'recipe'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Cách làm đơn giản
              </button>
              <button
                type="button"
                onClick={() => setFoodTab('spots')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  foodTab === 'spots'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Địa điểm thưởng thức
              </button>
            </div>

            {foodTab === 'flavor' && (
              <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-2">
                <h4 className="font-semibold text-stone-900">Ăn sao cho đúng điệu người Quảng?</h4>
                <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
                  {modal.data.howToEnjoy}
                </p>
              </div>
            )}

            {foodTab === 'recipe' && (
              <ol className="space-y-3">
                {modal.data.simpleRecipe.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-stone-200 text-sm sm:text-base text-stone-700"
                  >
                    <span className="font-mono text-xs font-semibold text-teal-800 bg-teal-100 px-2 py-0.5 rounded tabular-nums shrink-0 mt-0.5">
                      Bước {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            )}

            {foodTab === 'spots' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {modal.data.localSpots.map((spot) => (
                  <div
                    key={spot.name}
                    className="p-4 rounded-xl bg-white border border-stone-200 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 font-semibold text-stone-900">
                      <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{spot.name}</span>
                    </div>
                    <div className="text-xs text-stone-500">{spot.address}</div>
                    <p className="text-sm text-stone-700 pt-1">{spot.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
