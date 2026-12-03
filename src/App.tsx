import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  ChefHat,
  Compass,
  MapPin,
  Menu,
  Utensils,
  X,
} from 'lucide-react';
import {
  CULINARY_ITEMS,
  DESTINATIONS,
  DestinationItem,
  HERO_IMAGE,
  Landmark3DType,
} from './data/quangNamData';
import {
  CulinaryIllustration,
  ImageWithFallback,
  ThanhHaPotteryIllustration,
} from './components/CulturalIllustrations';
import { DetailModal, ModalState } from './components/DetailModal';
import { QuizGame } from './components/QuizGame';

type FilterValue = 'all' | Landmark3DType;

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>('all');
  const [modalState, setModalState] = useState<ModalState>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredDestinations = useMemo(() => {
    if (selectedFilter === 'all') return DESTINATIONS;
    return DESTINATIONS.filter((item) => item.id === selectedFilter);
  }, [selectedFilter]);

  const handleJumpToDestination = (destId: Landmark3DType) => {
    setSelectedFilter(destId);
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const openDestinationModal = (dest: DestinationItem) => {
    const pairedDish = CULINARY_ITEMS.find((d) => d.id === dest.mustTryDishId);
    setModalState({ type: 'destination', data: dest, pairedDish });
  };

  const openDishModal = (dishId: string) => {
    const dish = CULINARY_ITEMS.find((d) => d.id === dishId);
    if (dish) {
      setModalState({ type: 'culinary', data: dish });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      {/* Top Navigation Bar — Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 border-b border-stone-200/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark (single text element) */}
          <a
            href="#top"
            onClick={() => setSelectedFilter('all')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Quảng Nam Du Ký
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
            aria-label="Điều hướng chính"
          >
            <button
              type="button"
              onClick={() => handleJumpToDestination('hoi-an')}
              className="hover:text-amber-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hội An
            </button>
            <button
              type="button"
              onClick={() => handleJumpToDestination('my-son')}
              className="hover:text-amber-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mỹ Sơn
            </button>
            <button
              type="button"
              onClick={() => handleJumpToDestination('cu-lao-cham')}
              className="hover:text-amber-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cù Lao Chàm
            </button>
            <button
              type="button"
              onClick={() => handleJumpToDestination('bay-mau')}
              className="hover:text-amber-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Rừng Dừa
            </button>
            <a
              href="#am-thuc"
              className="hover:text-amber-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ẩm Thực
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#tro-choi"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Trò chơi đố vui
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100"
              aria-label="Mở menu điều hướng"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#FAF9F6] px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleJumpToDestination(dest.id)}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 bg-stone-100 hover:bg-amber-100 transition-colors"
                >
                  {dest.shortLabel}
                </button>
              ))}
              <a
                href="#am-thuc"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 bg-stone-100 hover:bg-amber-100 transition-colors"
              >
                Ẩm thực đặc sắc
              </a>
            </div>
            <a
              href="#tro-choi"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 transition-colors"
            >
              Trò chơi đố vui — Thử tài Thổ địa
            </a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-stone-950 text-white overflow-hidden">
          <div className="relative min-h-[480px] sm:min-h-[560px] flex items-center">
            <ImageWithFallback
              src={HERO_IMAGE}
              alt="Phố cổ Hội An bên dòng sông Hoài vào giờ vàng tại tỉnh Quảng Nam"
              fallbackTitle="Quảng Nam — Miền Di Sản"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/60 to-stone-950/25"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 w-full">
              <div className="max-w-2xl space-y-5">
                <div className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
                  Tỉnh Quảng Nam · Duyên hải Nam Trung Bộ, Việt Nam
                </div>

                <h1
                  className="font-display font-bold text-white leading-[1.12] tracking-tight text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
                >
                  Hành trình khám phá miền Di sản và Ẩm thực xứ Quảng
                </h1>

                <p className="text-base sm:text-lg text-stone-200 leading-relaxed max-w-xl">
                  Từ ánh đèn lồng vàng ươm phố cổ Hội An, những ngọn tháp Chăm ngàn năm
                  tại Mỹ Sơn đến vị đậm đà của tô Cao lầu, Mì Quảng — tất cả đang chờ bạn
                  tự tay xoay ngắm ở góc nhìn 3D sống động.
                </p>

                <div className="pt-2">
                  <a
                    href="#kham-pha"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Bắt đầu hành trình</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Clean 4-column regional fact strip below Hero */}
          <div className="bg-stone-900 border-t border-stone-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
              <div>
                <div className="font-mono text-xl font-semibold text-amber-400 tabular-nums">
                  02 Di sản
                </div>
                <div className="text-stone-300 mt-0.5">
                  Văn hóa Thế giới UNESCO (Hội An & Mỹ Sơn)
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-teal-400 tabular-nums">
                  125 km
                </div>
                <div className="text-stone-300 mt-0.5">
                  Đường bờ biển cùng Khu dự trữ sinh quyển Cù Lao Chàm
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-amber-400 tabular-nums">
                  05 Điểm đến
                </div>
                <div className="text-stone-300 mt-0.5">
                  Tích hợp mô hình kiến trúc 3D tương tác trực tiếp
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-teal-400 tabular-nums">
                  05 Đặc sản
                </div>
                <div className="text-stone-300 mt-0.5">
                  Kèm công thức đơn giản và địa chỉ quán ngon địa phương
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Interactive Exploration Section */}
        <section id="kham-pha" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs sm:text-sm font-medium text-teal-800">
                01. Bản đồ điểm đến tương tác
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
                Khám phá 5 vùng đất biểu tượng của Quảng Nam
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Chọn một địa danh bên dưới để lọc nhanh, hoặc bấm "Xem chi tiết" để xoay
                mô hình 3D không gian và đọc cẩm nang du lịch dành cho học sinh.
              </p>
            </div>
          </div>

          {/* Interactive Location Filter Tabs (No page reload) */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-stone-200/75 rounded-xl w-fit"
            role="tablist"
            aria-label="Lọc theo địa điểm tại Quảng Nam"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              Tất cả địa điểm
            </button>
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === dest.id}
                onClick={() => setSelectedFilter(dest.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedFilter === dest.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                {dest.shortLabel}
              </button>
            ))}
          </div>

          {/* Destination Cards Grid */}
          <div
            className={`grid gap-7 ${
              filteredDestinations.length === 1
                ? 'grid-cols-1 max-w-2xl'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredDestinations.map((dest) => (
              <article
                key={dest.id}
                className="flex flex-col bg-white rounded-2xl border border-stone-200 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                  {dest.image ? (
                    <ImageWithFallback
                      src={dest.image}
                      alt={dest.name}
                      fallbackTitle={dest.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ThanhHaPotteryIllustration className="w-full h-full" />
                  )}
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    {/* Clean unboxed metadata kicker */}
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{dest.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dest.category}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-stone-900">
                      {dest.name}
                    </h3>

                    <p className="text-sm text-stone-600 leading-relaxed">
                      {dest.summary}
                    </p>

                    <div className="pt-2 space-y-2 border-t border-stone-100">
                      <div className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>Điểm tham quan nổi bật</span>
                      </div>
                      <ul className="space-y-1 text-xs sm:text-sm text-stone-600">
                        {dest.highlights.map((hl, i) => (
                          <li key={i} className="leading-snug">
                            • {hl}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-stone-100">
                      <div className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        <span>Đặc sản nhất định phải thử</span>
                      </div>
                      <p className="text-sm font-medium text-amber-900 mt-1">
                        {dest.mustTryDishName}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDestinationModal(dest)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Box className="w-4 h-4" />
                    <span>Xem chi tiết & Góc nhìn 3D</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Culinary Showcase Section */}
        <section
          id="am-thuc"
          className="bg-stone-100/80 border-y border-stone-200 py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs sm:text-sm font-medium text-amber-800">
                02. Góc Ẩm thực đặc sắc
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
                Tinh hoa hương vị đất Quảng và địa chỉ thưởng thức
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Mỗi món ăn Quảng Nam là một câu chuyện về sản vật sông Thu Bồn, ruộng đồng
                và biển đảo. Bấm "Xem chi tiết" để khám phá hương vị, cách nấu đơn giản tại
                nhà và quán ngon bản địa.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {CULINARY_ITEMS.map((dish, idx) => (
                <article
                  key={dish.id}
                  className={`flex flex-col bg-white rounded-2xl border border-stone-200 overflow-hidden ${
                    idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`${
                      idx === 0
                        ? 'lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full'
                        : 'aspect-[4/3]'
                    } bg-stone-100 overflow-hidden`}
                  >
                    {dish.image ? (
                      <ImageWithFallback
                        src={dish.image}
                        alt={dish.name}
                        fallbackTitle={dish.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <CulinaryIllustration
                        type={dish.illustrationKey || 'com-ga'}
                        className="w-full h-full"
                      />
                    )}
                  </div>

                  <div
                    className={`p-5 sm:p-6 flex flex-col justify-between space-y-5 ${
                      idx === 0 ? 'lg:col-span-6' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span>{dish.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dish.priceRange}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-stone-900">
                        {dish.name}
                      </h3>

                      <p className="text-sm text-stone-600 leading-relaxed">
                        {dish.shortDesc}
                      </p>

                      <div className="pt-2 border-t border-stone-100 space-y-1.5">
                        <div className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>Địa điểm thưởng thức gợi ý</span>
                        </div>
                        {dish.localSpots.map((spot) => (
                          <div key={spot.name} className="text-xs sm:text-sm text-stone-600">
                            <span className="font-medium text-stone-900">{spot.name}</span>
                            <span> — {spot.address}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openDishModal(dish.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-900 hover:text-white hover:border-stone-900 text-stone-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <ChefHat className="w-4 h-4" />
                      <span>Xem chi tiết món ăn</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Quiz Mini-Game */}
        <section id="tro-choi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs sm:text-sm font-medium text-teal-800">
              03. Mini-game tương tác
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
              Thử tài Thổ địa Quảng Nam
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Trả lời nhanh 5 câu hỏi thú vị về di sản, văn hóa và đặc sản xứ Quảng để
              nhận danh hiệu nhà thám hiểm nhé!
            </p>
          </div>

          <QuizGame />
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-lg">
            <div className="font-display text-lg font-bold text-white">
              Quảng Nam Du Ký
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Dự án học tập trải nghiệm của học sinh — Giới thiệu văn hóa, di sản du lịch
              và ẩm thực đặc sắc tỉnh Quảng Nam, Việt Nam.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-stone-400">
            <a href="#kham-pha" className="hover:text-white transition-colors">
              Khám phá địa điểm
            </a>
            <a href="#am-thuc" className="hover:text-white transition-colors">
              Góc Ẩm thực
            </a>
            <a href="#tro-choi" className="hover:text-white transition-colors">
              Thử tài Thổ địa
            </a>
          </div>
        </div>
      </footer>

      {/* Shared Detail Modal for 3D Landmark & Culinary Guide */}
      <DetailModal
        modal={modalState}
        onClose={() => setModalState(null)}
        onSwitchToDish={(dishId) => openDishModal(dishId)}
      />
    </div>
  );
}
